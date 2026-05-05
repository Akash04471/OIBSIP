document.addEventListener('DOMContentLoaded', () => {
    const forms = document.querySelectorAll('.ajax-form');
    
    forms.forEach(form => {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData(form);
            
            // Password confirmation check
            if (form.id === 'passwordForm') {
                if (formData.get('newPassword') !== formData.get('confirmPassword')) {
                    showToast('Passwords do not match!', 'error');
                    return;
                }
            }

            try {
                const response = await fetch(window.location.href, {
                    method: 'POST',
                    body: new URLSearchParams(formData)
                });
                
                const result = await response.json();
                
                if (result.success) {
                    showToast(result.message, 'success');
                    if (form.id === 'passwordForm') form.reset();
                } else {
                    showToast(result.message, 'error');
                }
            } catch (error) {
                showToast('An unexpected error occurred.', 'error');
            }
        });
    });
});

function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.style.borderLeft = `4px solid ${type === 'success' ? 'var(--success)' : 'var(--danger)'}`;
    toast.innerHTML = `
        <span style="flex-grow: 1">${message}</span>
        <button onclick="this.parentElement.remove()" style="background: none; border: none; color: white; cursor: pointer; margin-left: 1rem;">×</button>
    `;
    
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 5000);
}
