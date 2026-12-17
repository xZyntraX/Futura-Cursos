import { showToast } from "../components/toast.js";

const WHATSAPP_CATALOG = "558188201499";

function getField(form, name) {
  return form.elements.namedItem(name);
}

export function initializeContactForm() {
  const form = document.querySelector("#contact-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = getField(form, "name");
    const email = getField(form, "email");
    const phone = getField(form, "phone");
    const message = getField(form, "message");
    const required = [name, email, message];
    const invalid = required.find((field) => !field.value.trim() || !field.checkValidity());

    form.querySelectorAll(".form-error").forEach((field) => field.classList.remove("form-error"));
    if (invalid) {
      invalid.classList.add("form-error");
      invalid.focus();
      showToast("Confira os campos obrigatórios e informe um e-mail válido.");
      return;
    }

    const lines = [
      "Olá! Gostaria de informações sobre os cursos da Futura.",
      "",
      `Nome: ${name.value.trim()}`,
      `E-mail: ${email.value.trim()}`,
      phone.value.trim() ? `Telefone: ${phone.value.trim()}` : null,
      `Mensagem: ${message.value.trim()}`,
    ].filter(Boolean);
    const url = `https://wa.me/${WHATSAPP_CATALOG}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    showToast("Sua mensagem foi preparada. Conclua o envio na conversa do WhatsApp.");
  });
}
