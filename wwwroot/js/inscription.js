'use strict';

// Toggle afficher/masquer mot de passe
document.querySelectorAll('.input__toggle[data-target]').forEach(btn => {
    const targetName = btn.dataset.target;
    const input = document.querySelector(`[name="${targetName}"]`);
    if (!input) return;

    btn.addEventListener('click', () => {
        const isVisible = input.type === 'text';
        input.type = isVisible ? 'password' : 'text';
        btn.textContent = isVisible ? 'Afficher' : 'Masquer';
        btn.setAttribute('aria-pressed', String(!isVisible));
    });
});

// Spinner au submit
const form = document.querySelector('form');
const submitBtn = form?.querySelector('button[type="submit"]');
if (form && submitBtn) {
    form.addEventListener('submit', () => {
        if (form.checkValidity()) {
            submitBtn.classList.add('is-loading');
            submitBtn.disabled = true;
        }
    });
}
