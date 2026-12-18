// Simple client-side validation used by both the sign-up and contact forms.
// A real site would send the data to a server; here we just show a success message.
const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  let valid = true;

  form.querySelectorAll("[required]").forEach(function (field) {
    const error = document.getElementById(field.id + "-error");
    const bad = !field.value.trim() || (field.type === "email" && !field.checkValidity());
    error.style.display = bad ? "block" : "none";
    if (bad) valid = false;
  });

  if (valid) {
    document.getElementById("success").style.display = "block";
    form.reset();
  }
});