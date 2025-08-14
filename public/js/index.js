function addWish() {
    const nameInput = document.getElementById('wishName');
    const contentInput = document.getElementById('wishContent');
    const name = nameInput.value.trim();
    const content = contentInput.value.trim();

    if (name && content) {
        const wishItem = document.createElement('div');
        wishItem.className = 'wish-item';
        wishItem.innerHTML = `
                    <div class="wish-content">
                        <div class="wish-name">${name}</div>
                        <div class="wish-description">${content}</div>
                    </div>
                    <button class="delete-btn" onclick="removeWish(this)">🗑️</button>
                `;

        document.getElementById('wishesList').appendChild(wishItem);
        nameInput.value = '';
        contentInput.value = '';
    }
}

function removeWish(button) {
    button.parentElement.remove();
}

// Modal Functionality
function openModal(imageSrc) {
    document.getElementById("clickSound2").currentTime = 0;
    document.getElementById("clickSound2").play();
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    modalImage.src = imageSrc;
    modal.classList.add('active');
}

function closeModal() {
    const modal = document.getElementById('imageModal');
    modal.classList.remove('active');
    document.getElementById("clickSound").currentTime = 0;
    document.getElementById("clickSound").play();
}

// Close modal when clicking outside the image
document.getElementById('imageModal').addEventListener('click', function (e) {
    if (e.target === this) {
        closeModal();
    }
});

// Add Enter key support for wish form
document.getElementById('wishName').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        document.getElementById('wishContent').focus();
    }
});

document.getElementById('wishContent').addEventListener('keypress', function (e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        addWish();
    }
});
