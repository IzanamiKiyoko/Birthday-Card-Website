function shootLeft() {
    confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.5 }
    });
}

// Hàm bắn pháo từ bên phải
function shootRight() {
    confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.5 }
    });
}

// Bắn liên tục từ 2 bên trong 2 giây rồi dừng
let duration = 2000; // thời gian bắn: 2 giây
let end = Date.now() + duration;
const continueBtn = document.getElementById('goWish');
let interval = setInterval(() => {
    shootLeft();
    shootRight();
    let pop = document.getElementById("clickSound3");
    pop.play().catch(e => {
        console.log("Autoplay 1 bị chặn, hãy click để nghe nhé!");
    });

    setTimeout(() => {
        pop = document.getElementById("clickSound4");
        pop.play().catch(e => {
            console.log("Autoplay 2 bị chặn, hãy click để nghe nhé!");
        });
    }, 1000);
    window.scrollTo(0, 0);

    if (Date.now() > end) {
        clearInterval(interval);
        continueBtn.classList.add('show-continue-btn'); // Hiện nút "Tiếp tục" sau khi bắn xong
    }
}, 300); // bắn mỗi 300ms