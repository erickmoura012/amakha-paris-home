// Contador regressivo da faixa "Ofertas limitadas".
// O prazo é calculado na primeira visita a partir de data-duration ("2d 12h 25m 45s")
// e guardado no localStorage, para a contagem continuar de onde parou ao recarregar.

const STORAGE_KEY = "amakha:oferta-termina-em";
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

export function initCountdown() {
  const root = document.querySelector("[data-countdown]");
  if (!root) return;

  const fields = {
    days: root.querySelector("[data-countdown-days]"),
    hours: root.querySelector("[data-countdown-hours]"),
    minutes: root.querySelector("[data-countdown-minutes]"),
    seconds: root.querySelector("[data-countdown-seconds]"),
  };
  const deadline = getDeadline(parseDuration(root.dataset.duration ?? "2d"));

  function setField(element, value) {
    const text = pad(value);
    if (element.textContent === text) return;
    element.textContent = text;
    // reinicia a animação de "virada" do número
    element.classList.remove("is-ticking");
    void element.offsetWidth;
    element.classList.add("is-ticking");
  }

  function render() {
    const remaining = Math.max(0, deadline - Date.now());
    setField(fields.days, Math.floor(remaining / UNIT_MS.d));
    setField(fields.hours, Math.floor((remaining % UNIT_MS.d) / UNIT_MS.h));
    setField(fields.minutes, Math.floor((remaining % UNIT_MS.h) / UNIT_MS.m));
    setField(fields.seconds, Math.floor((remaining % UNIT_MS.m) / UNIT_MS.s));
    if (remaining === 0) clearInterval(timer);
  }

  render();
  const timer = setInterval(render, 1000);
}
