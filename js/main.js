const form = document.getElementById('bookingForm');
const toast = document.getElementById('toast');

function showToast(msg = 'Saved') {
    toast.textContent = msg;
    toast.style.opacity = '1';
    toast.style.pointerEvents = 'auto';
    toast.style.transform = 'translateY(0)';
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.pointerEvents = 'none';
    }, 2400);
}

if (form) {
    form.addEventListener('submit', (e) => {
        const data = new FormData(form);
        const checkin = data.get('checkin');
        const checkout = data.get('checkout');
        if (checkin && checkout && new Date(checkin) > new Date(checkout)) {
            e.preventDefault();
            showToast('Check-out must be after check-in');
            return;
        }
        showToast('Submitting...');
        // allow other submit handlers (e.g. your fetch to Google Script) to run
    });

    form.addEventListener('reset', () => {
        setTimeout(() => showToast('Form reset'), 120);
    });
}