document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('orderForm');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form data
            const formData = new FormData(form);
            const order = {
                id: Date.now(),
                timestamp: new Date().toISOString(),
                name: formData.get('name'),
                whatsapp: formData.get('whatsapp'),
                delivery: formData.get('delivery'),
                flavor: formData.get('flavor'),
                status: 'pending' // pending, done
            };

            // Save to localStorage
            const existingOrders = JSON.parse(localStorage.getItem('chickunyah_orders') || '[]');
            existingOrders.push(order);
            localStorage.setItem('chickunyah_orders', JSON.stringify(existingOrders));

            // Show success feedback
            const btn = form.querySelector('.btn-submit');
            const originalText = btn.innerText;

            btn.innerText = 'Pesanan Terkirim! 🎉';
            btn.style.backgroundColor = '#4CAF50';

            // Reset form
            form.reset();

            // Reset button after 3 seconds
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.backgroundColor = '';
            }, 3000);

            alert(`Terima kasih ${order.name}! Pesananmu sudah kami terima. Ditunggu ya! 🍗`);
        });
    }
});
