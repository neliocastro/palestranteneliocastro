// Formulário de contato: monta a mensagem e abre o WhatsApp já preenchido.
(function () {
  var WHATSAPP = "5571992005271";
  var form = document.getElementById("contato-form");
  var note = document.getElementById("form-note");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var invalid = null;
    ["f-nome", "f-email", "f-msg"].forEach(function (id) {
      var el = document.getElementById(id);
      var ok = el.value.trim() !== "" && (el.type !== "email" || el.checkValidity());
      el.setAttribute("aria-invalid", ok ? "false" : "true");
      if (!ok && !invalid) invalid = el;
    });
    if (invalid) {
      note.textContent = "Preencha nome, email válido e a mensagem para continuar.";
      invalid.focus();
      return;
    }
    var d = new FormData(form);
    var texto =
      "Olá, Nélio! Vim pelo site.\n\n" +
      "Nome: " + d.get("nome") + "\n" +
      "Email: " + d.get("email") + "\n" +
      (d.get("empresa") ? "Empresa: " + d.get("empresa") + "\n" : "") +
      "\n" + d.get("mensagem");
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto), "_blank", "noopener");
    note.textContent = "Abrimos o WhatsApp com sua mensagem. Obrigado! Retorno em breve.";
  });
})();
