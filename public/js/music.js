let music = document.getElementById("birthdayMusic");
let scriptLoaded = false; // Cờ để tránh load nhiều lần

function runAfterMusicReady() {
    if (scriptLoaded) return; // Nếu đã chạy rồi thì bỏ qua
    scriptLoaded = true;

    // 👉 Phát nhạc
    music.play().catch(err => {
        console.log("Trình duyệt chặn autoplay nè 😢 Nhấn thử gì đó đi~");
        location.reload();
    });

    // 👉 Xóa script không mong muốn
    const allScripts = document.querySelectorAll('script');
    allScripts.forEach(script => {
        if (script.src.includes("ten_script_can_chan.js")) {
            script.remove(); // Gỡ ra trước khi nó chạy
        }
    });

    // 👉 Thêm script confetti
    const newScript = document.createElement("script");
    newScript.src = "./js/confetti.js";
    newScript.onload = () => {
        console.log("Confetti đã sẵn sàng 🎉✨");
        // Gọi hàm bắn confetti nếu cần:
        if (typeof shootConfetti === 'function') {
            shootConfetti(); // hoặc gọi hiệu ứng tuỳ tên hàm em có
        }
    };
    document.body.appendChild(newScript);
}

// ⏳ Dự phòng: Sau 3 giây nếu `canplaythrough` không gọi
setTimeout(() => {
    if (music.readyState >= 3) {
        runAfterMusicReady();
    }
}, 3000);

window.addEventListener("click", () => {
    music.addEventListener("canplaythrough", runAfterMusicReady);
});
