// Contador regressivo da faixa "Ofertas limitadas".
// O prazo é calculado na primeira visita a partir de data-duration ("2d 12h 25m 45s")
// e guardado no localStorage, para a contagem continuar de onde parou ao recarregar.
// Cada dígito "rola" para cima quando muda, como no layout (o 4 sobe e o 5 entra por baixo).

const STORAGE_KEY = "amakha:oferta-termina-em:v2";
const UNIT_MS = { d: 86_400_000, h: 3_600_000, m: 60_000, s: 1_000 };

function parseDuration(text) {
  return [...text.matchAll(/(\d+)\s*([dhms])/g)].reduce((total, [, value, unit]) => total + Number(value) * UNIT_MS[unit], 0);
}

function getDeadline(duration) {
  const saved = Number(localStorage.getItem(STORAGE_KEY));
  if (saved > Date.now()) return saved;

  const deadline = Date.now() + duration;
  localStorage.setItem(STORAGE_KEY, String(deadline));
  return deadline;
}

const pad = (value) => String(value).padStart(2, "0");

// Transforma "45" em dois <span class="digit"> independentes, um por algarismo
function buildDigits(element) {
  const digits = pad(element.textContent.trim()).split("").map((char) => {
    const digit = document.createElement("span");
    digit.className = "digit";
    digit.innerHTML = `<span class="digit__value">${char}</span>`;
    return digit;
  });
  element.replaceChildren(...digits);
  return digits;
}

// Empilha o número antigo e o novo e anima a pilha subindo; ao terminar, fica só o novo
function rollDigit(digit, next) {
  const current = digit.querySelector(".digit__value:last-child");
  if (current.textContent === next) return;

  const incoming = document.createElement("span");
  incoming.className = "digit__value";
  incoming.textContent = next;
  digit.append(incoming);
  void digit.offsetWidth; // força o navegador a "ver" o novo número parado antes de animar
  digit.classList.add("is-rolling");

  digit.addEventListener(
    "transitionend",
    () => {
      current.remove();
      digit.classList.remove("is-rolling");
    },
    { once: true }
  );
}

export function initCountdown() {
  const root = document.querySelector("[data-countdown]");
  if (!root) return;

  const fields = ["days", "hours", "minutes", "seconds"].map((unit) => ({
    unit,
    digits: buildDigits(root.querySelector(`[data-countdown-${unit}]`)),
  }));
  const deadline = getDeadline(parseDuration(root.dataset.duration ?? "2d"));

  function setField(digits, value) {
    pad(value).split("").forEach((char, i) => rollDigit(digits[i], char));
  }

  function render() {
    const remaining = Math.max(0, deadline - Date.now());
    const values = {
      days: Math.floor(remaining / UNIT_MS.d),
      hours: Math.floor((remaining % UNIT_MS.d) / UNIT_MS.h),
      minutes: Math.floor((remaining % UNIT_MS.h) / UNIT_MS.m),
      seconds: Math.floor((remaining % UNIT_MS.m) / UNIT_MS.s),
    };
    fields.forEach(({ unit, digits }) => setField(digits, values[unit]));
    root.setAttribute("aria-label", `Tempo restante da oferta: ${values.days} dias, ${values.hours} horas, ${values.minutes} minutos`);
    if (remaining === 0) clearInterval(timer);
  }

  render();
  const timer = setInterval(render, 1000);
}
