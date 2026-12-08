const form = document.getElementById("loginForm");
const email = document.getElementById("Email");
const password = document.getElementById("Password");
const toggle = document.getElementById("togglePassword");
const submitBtn = document.getElementById("submitBtn");
const capsWarning = document.getElementById("capsWarning");

// --- Afficher / masquer le mot de passe ---
toggle.addEventListener("click", () => {
    const hidden = password.type === "password";
    password.type = hidden ? "text" : "password";
    toggle.textContent = hidden ? "Masquer" : "Afficher";
    toggle.setAttribute("aria-pressed", String(hidden));
});

// --- Avertissement Verr. Maj ---
password.addEventListener("keyup", (e) => {
    capsWarning.hidden = !e.getModifierState("CapsLock");
});
password.addEventListener("blur", () => (capsWarning.hidden = true));

// --- Validation visuelle simple (côté navigateur) ---
function setError(input, message) {
    const field = input.closest(".field");
    const errorSpan = field.querySelector(".field__error");
    field.classList.toggle("is-invalid", Boolean(message));
    errorSpan.textContent = message || "";
}

function validateEmail() {
    const value = email.value.trim();
    if (!value) return setError(email, "L'adresse e-mail est obligatoire"), false;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return setError(email, "Adresse e-mail invalide"), false;
    return setError(email, ""), true;
}

function validatePassword() {
    if (!password.value) return setError(password, "Le mot de passe est obligatoire"), false;
    return setError(password, ""), true;
}

email.addEventListener("blur", validateEmail);
password.addEventListener("blur", validatePassword);
email.addEventListener("input", () => email.closest(".field").classList.contains("is-invalid") && validateEmail());
password.addEventListener("input", () => password.closest(".field").classList.contains("is-invalid") && validatePassword());

// --- Soumission : validation puis état de chargement ---
form.addEventListener("submit", (e) => {
    const emailOk = validateEmail();
    const passwordOk = validatePassword();

    if (!emailOk || !passwordOk) {
        e.preventDefault();
        (emailOk ? password : email).focus();
        return;
    }
    submitBtn.classList.add("is-loading");
});