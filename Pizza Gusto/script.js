document.addEventListener('DOMContentLoaded', () => {
    // Form Elements
    const pizzaForm = document.getElementById('pizza-form');
    const nameInput = document.getElementById('pizza-name');
    const priceInput = document.getElementById('pizza-price');
    const descInput = document.getElementById('pizza-description');
    const imageInput = document.getElementById('pizza-image');
    const dropZone = document.getElementById('drop-zone');
    const imagePreview = document.getElementById('image-preview');

    // Preview Elements
    const previewDrawer = document.getElementById('preview-drawer');
    const btnPreview = document.getElementById('btn-preview');
    const btnClosePreview = document.getElementById('close-preview');
    const btnToggleDesktop = document.getElementById('toggle-desktop');
    const btnToggleMobile = document.getElementById('toggle-mobile');
    const previewViewport = document.getElementById('preview-viewport');
    
    // Live Preview Display Elements
    const previewName = document.getElementById('preview-display-name');
    const previewPrice = document.getElementById('preview-display-price');
    const previewDesc = document.getElementById('preview-display-description');
    const previewImage = document.getElementById('preview-display-image');

    // Notification
    const notification = document.getElementById('notification');

    // --- State Management ---
    const updatePreview = () => {
        previewName.textContent = nameInput.value || 'Pizza Name';
        previewPrice.textContent = `${parseFloat(priceInput.value || 0).toFixed(2)} €`;
        previewDesc.textContent = descInput.value || 'Deine Pizzabeschreibung hier...';
    };

    // --- Form Event Listeners ---
    nameInput.addEventListener('input', updatePreview);
    priceInput.addEventListener('input', updatePreview);
    descInput.addEventListener('input', updatePreview);

    // --- Image Handling ---
    dropZone.addEventListener('click', () => imageInput.click());

    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.style.borderColor = 'var(--primary)';
        dropZone.style.backgroundColor = 'var(--glass)';
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.style.borderColor = 'var(--border)';
        dropZone.style.backgroundColor = 'transparent';
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        const files = e.dataTransfer.files;
        if (files.length) {
            handleImage(files[0]);
        }
    });

    imageInput.addEventListener('change', (e) => {
        if (e.target.files.length) {
            handleImage(e.target.files[0]);
        }
    });

    const handleImage = (file) => {
        if (!file.type.startsWith('image/')) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            imagePreview.src = e.target.result;
            imagePreview.classList.remove('hidden');
            previewImage.src = e.target.result;
            
            // Hide upload text
            dropZone.querySelector('.upload-content').classList.add('hidden');
        };
        reader.readAsDataURL(file);
    };

    // --- Drawer Control ---
    btnPreview.addEventListener('click', () => {
        previewDrawer.classList.add('open');
        document.body.style.overflow = 'hidden';
    });

    btnClosePreview.addEventListener('click', () => {
        previewDrawer.classList.remove('open');
        document.body.style.overflow = '';
    });

    document.querySelector('.drawer-overlay').addEventListener('click', () => {
        previewDrawer.classList.remove('open');
        document.body.style.overflow = '';
    });

    // --- Viewport Toggles ---
    btnToggleDesktop.addEventListener('click', () => {
        btnToggleDesktop.classList.add('active');
        btnToggleMobile.classList.remove('active');
        previewViewport.className = 'viewport-desktop';
    });

    btnToggleMobile.addEventListener('click', () => {
        btnToggleMobile.classList.add('active');
        btnToggleDesktop.classList.remove('active');
        previewViewport.className = 'viewport-mobile';
    });

    // --- Submit Handling ---
    pizzaForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulate adding to system
        console.log('Adding pizza to system:', {
            name: nameInput.value,
            price: priceInput.value,
            description: descInput.value,
            image: imagePreview.src
        });

        // Show notification
        notification.classList.remove('hidden');
        setTimeout(() => notification.classList.add('show'), 10);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.classList.add('hidden'), 400);
        }, 3000);
    });

    // Initialize preview
    updatePreview();
});
