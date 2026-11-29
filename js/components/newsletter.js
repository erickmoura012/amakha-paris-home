// Formulário da newsletter: valida no front e simula o envio (não há backend neste teste).

export function initNewsletter() {
  const form = document.querySelector("[data-newsletter]");
  if (!form) return;

  const feedback = form.querySelector("[data-newsletter-feedback]");
  const name = form.elements.nome;
  const email = form.elements.email;
  const consultant = form.elements.consultor;   // RadioNodeList: .value é a opção marcada ("" se nenhuma)

  function showMessage(text, type) {
    feedback.textContent = text;
    feedback.className = `newsletter__feedback is-${type}`;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!name.value.trim()) {
      showMessage("Digite seu nome para continuar.", "error");
      name.focus();
      return;
    }
    // checkValidity usa a validação nativa do type="email"
    if (!email.checkValidity()) {
      showMessage("Digite um e-mail válido.", "error");
      email.focus();
      return;
    }

    if (!consultant.value) {
      showMessage("Conta pra gente: você é consultor(a)?", "error");
      form.querySelector("[name=consultor]").focus();
      return;
    }

    const greeting = consultant.value === "sim" ? "Bom ter você no time" : "Bem-vindo(a)";
    showMessage(`${greeting}, ${name.value.trim()}! Você vai receber nossas novidades em ${email.value.trim()}.`, "success");
    form.reset();
  });
}
