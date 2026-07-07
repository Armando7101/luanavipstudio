// 1. Capturamos los elementos del HTML usando sus IDs
const openBtn = document.getElementById('open-booking');
const closeBtn = document.getElementById('close-booking');
const modal = document.getElementById('booking-modal');

// 2. Evento para ABRIR la ventana de reservas
if (openBtn && modal) {
    openBtn.addEventListener('click', () => {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Evita que la página de fondo se mueva
    });
}

// 3. Evento para CERRAR la ventana al tocar la (X)
if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = ''; // Devuelve el movimiento normal a la página
    });
}

// 4. Si tocan el fondo oscuro fuera de la ventana, también se cierra
if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }
    });
}