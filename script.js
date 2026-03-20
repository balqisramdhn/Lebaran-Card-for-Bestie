const audio = document.getElementById('audioLebaran');
const overlay = document.getElementById('overlay');
const popupContent = document.getElementById('popup-content');
const popupText = document.getElementById('popup-text');

let isMusicPlaying = false;

function openCard(pesan) {
    // Putar musik saat pertama kali klik
    if (!isMusicPlaying) {
        audio.play().catch(e => console.log("Musik butuh klik manual"));
        isMusicPlaying = true;
    }

    // Tampilkan pesan
    overlay.style.display = 'flex';
    setTimeout(() => {
        popupText.innerText = pesan;
        popupContent.style.transform = 'scale(1)';
    }, 50);
}

function closeCard() {
    popupContent.style.transform = 'scale(0)';
    setTimeout(() => {
        overlay.style.display = 'none';
    }, 300);
}
