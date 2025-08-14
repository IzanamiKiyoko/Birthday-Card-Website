let text = ``;
const clickSound = document.getElementById("clickSound");
let container = document.getElementById('container2');
let continuebtn = document.getElementById('goWish');
let index = 0;
function goWish() {
    text = `🌸 Gửi đến Mẹ - người phụ nữ dịu dàng nhất thế gian của con... 🌸

Hôm nay là một ngày thật đặc biệt –
Ngày mà thiên thần dịu hiền nhất được sinh ra để làm mẹ của con.
Con muốn gửi đến mẹ tất cả yêu thương,
tất cả những lời chúc đẹp đẽ nhất mà trái tim con có thể nghĩ đến.

✨ Chúc mẹ yêu của con:

Luôn khỏe mạnh, bình an mỗi ngày.
Mỉm cười thật nhiều, hạnh phúc thật lâu.
Luôn rực rỡ như ánh nắng sớm mai, và dịu dàng như những cơn gió mùa thu.

Cảm ơn mẹ vì đã luôn là nơi con tìm về,
là bến đỗ bình yên sau bao sóng gió,
là người yêu con bằng một tình yêu vô điều kiện,
lặng thầm như những vì sao không bao giờ tắt.

🌷 Con không giỏi nói lời hoa mỹ,
nhưng con yêu mẹ bằng tất cả những gì chân thành nhất từ tim con.
Dù thời gian có trôi, con vẫn sẽ mãi là đứa con bé nhỏ trong vòng tay mẹ.

Chúc mẹ sinh nhật thật an lành,
và mong mẹ luôn mỉm cười, mỗi ngày đều là một ngày vui.

💖 Con yêu mẹ nhiều lắm! 💖`;
    clickSound.currentTime = 0; // reset để phát lại từ đầu
    clickSound.play();
    container = document.getElementById('container2');
    continuebtn = document.getElementById('goStory1');
    index = 0;
    document.getElementById("goWish").classList.remove('show-continue-btn');
    const div = document.getElementById("wishCardContainer")
    div.classList.add('show-card');
    div.scrollIntoView({ behavior: 'smooth', block: 'start' });
    typeChar();
    confetti({
        particleCount: 100,
        spread: 360,
        origin: { x: 0.5, y: 0.5 }
    });
}
function goStory1() {
    text = `
Mẹ yêu dấu ơi,

Nhớ không mẹ,
Có một lần – chúng ta đã cùng nhau rong ruổi qua những con đường nắng vàng,
Để về với Hồ Tràm – nơi sóng biển vỗ về như những cái ôm dịu dàng của mẹ...

Hôm ấy, trời trong veo như ánh mắt mẹ nhìn con thuở nhỏ,
Biển xanh biếc như tình yêu mẹ dành cho con – không vơi, không cạn.
Mẹ ngồi bên con trên bãi cát mềm, hai mẹ con kể nhau nghe chuyện đời thường,
Mà sao lúc đó, con thấy mọi lo toan bỗng dưng tan biến hết,
Chỉ còn lại tiếng cười của mẹ hòa vào tiếng gió và sóng vỗ.

Con vẫn còn nhớ...
Mẹ đã đội nón lá, tay xách giỏ đựng trái cây, miệng thì cười tít mắt,
Mẹ nói: “Sống là phải vui như thế này nè!”
Và lúc ấy, con đã thầm mong:
Ước gì khoảnh khắc ấy mãi mãi dừng lại ở đó – mẹ luôn khỏe mạnh, luôn hạnh phúc, luôn rực rỡ như mặt trời trên biển.

🌸 Hôm nay, nhân ngày mẹ sinh ra giữa đời này –
Con chỉ mong được một lần nữa cùng mẹ trở về Hồ Tràm,
Lại ngồi bên nhau, không cần nói nhiều – chỉ cần mẹ cười.

Chúc mẹ yêu của con sinh nhật an lành,
Niềm vui nhiều như cát biển,
Sức khỏe dồi dào như những con sóng nối tiếp nhau không ngừng.
Con sẽ luôn ở bên mẹ – như cát ôm lấy biển, như gió ve vuốt làn tóc mẹ trong chiều.

💖 Mẹ chính là mùa hè đẹp nhất đời con 💖

Thương mẹ rất nhiều...
`;
    clickSound.currentTime = 0; // reset để phát lại từ đầu
    clickSound.play();
    container = document.getElementById('container3');
    continuebtn = document.getElementById('goStory2');
    index = 0;
    document.getElementById("goStory1").classList.remove('show-continue-btn');
    const div = document.getElementById("story1CardContainer")
    div.classList.add('show-card');
    div.scrollIntoView({ behavior: 'smooth', block: 'start' });
    typeChar();
    confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.8 }
    });
    confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.8 }
    });

}
function goStory2() {
    text = `
Mẹ yêu quý của con,

Tết Nguyên Đán năm 2025 –
Một mùa xuân nữa lại về,
Cũng là một lần nữa con thấy mẹ tất bật giữa gian bếp,
Tay thoăn thoắt gói bánh, miệng thì cười móm mém khi kể lại chuyện Tết xưa.

🌸 Mẹ có nhớ không…
Sáng 29 Tết, mẹ gọi con dậy sớm, hai mẹ con cùng nhau ra chợ hoa,
Con còn vụng về chọn nhầm cả chậu cúc héo,
Mà mẹ chỉ cười: “Cúc nào cũng đẹp, miễn là lòng mình tươi.”

Tối 30, trong lúc cả xóm bắn pháo hoa tí tách,
Con ngồi cùng mẹ, cắt dưa hấu ra,
Mẹ nói: “Năm nay dưa đỏ tươi như lộc đỏ trong nhà vậy con ạ.”
Và con chỉ khẽ cười…
Vì mỗi Tết con có mẹ bên cạnh – là một điều ước đã thành sự thật.

🧧 Tết năm ấy –
Con được lì xì từ mẹ, nhưng món quà quý giá nhất lại là lời dặn dịu dàng:
“Lớn rồi thì phải vui vẻ, đừng lo chuyện thiên hạ quá nhiều,
Làm điều gì thấy đúng thì cứ đi, sai thì về, luôn có mẹ chờ.”

🎋 Hôm nay – ngày sinh nhật mẹ,
Con lại muốn viết những dòng này như một tờ lịch mới,
Tặng mẹ một năm bình an, vạn sự hanh thông,
Tặng mẹ một mùa xuân rạng rỡ – không chỉ bên ngoài, mà cả trong tim.

💖 Cảm ơn mẹ vì đã là mùa xuân không bao giờ tàn trong đời con… 💖

Con yêu mẹ bằng cả một bầu trời pháo hoa đêm giao thừa 🌠
`;
    clickSound.currentTime = 0; // reset để phát lại từ đầu
    clickSound.play();
    container = document.getElementById('container4');
    continuebtn = document.getElementById('goStory3');
    index = 0;
    document.getElementById("goStory2").classList.remove('show-continue-btn');
    const div = document.getElementById("story2CardContainer")
    div.classList.add('show-card');
    div.scrollIntoView({ behavior: 'smooth', block: 'start' });
    typeChar();
}
function goStory3() {
    text = `
Mẹ ơi,

Có những chuyến đi không phải để đến đâu,
Mà là để được ở cạnh nhau, thật trọn vẹn, thật thanh xuân...

Và chuyến đi Nha Trang năm ấy – chính là một hành trình như thế 🌊
Mình đi qua những con đường ven biển, gió thổi rối tóc,
Mẹ ngồi bên con trên chuyến xe dài, ánh mắt nhìn xa xăm mà lòng lại dịu êm.

🌺 Ở cảng Cam Ranh, gió thổi mằn mặn, mùi biển lan tỏa khắp không gian.
Con nhớ… mẹ vừa xách giỏ vừa chỉ về phía xa, cười nói:
“Chỗ kia là đảo Bình Ba đó con, nghe nói tôm hùm ở đó ngon nhất vùng!”
Thế là hai mẹ con mình lại háo hức lên tàu, vẫy sóng như những đứa trẻ lần đầu thấy biển.

🛥️ Tới Bình Ba, mẹ ngồi nghỉ dưới bóng dừa,
Con thì chạy vòng vòng như con nít, tìm góc chụp hình thật đẹp cho mẹ.
Con bảo: “Mẹ cười đi, con chụp!”
Mẹ cười thật hiền, như nắng tan vào da thịt –
Và con nhận ra: Chẳng có cảnh đẹp nào bằng nụ cười của mẹ giữa đất trời bao la.

🍽️ Buổi tối hôm đó, mình cùng ăn hải sản trên bãi cát,
Mẹ gắp cho con miếng tôm hùm, rồi nói nhỏ:
“Mẹ chẳng cần gì nhiều, chỉ cần con khỏe, con vui, và nhớ đi đâu cũng nghĩ về mẹ là được rồi…”

💖 Sinh nhật năm nay, con nhớ về những ngày nắng ấy,
Những bước chân mẹ in trên cát, những tiếng cười tan trong gió,
Và con chỉ mong… được cùng mẹ đi khắp thế gian,
Dù chân có mỏi, lòng vẫn mãi bình yên – vì có mẹ ở đó.

Chúc mẹ sinh nhật thật vui,
Tuổi mới nhiều nắng như Nha Trang, nhiều gió mát như Cam Ranh,
Và tròn đầy như con sóng êm đềm vỗ về trên đảo Bình Ba… 🌊

Mẹ là đại dương hiền hòa nhất đời con…
`;
    clickSound.currentTime = 0; // reset để phát lại từ đầu
    clickSound.play();
    container = document.getElementById('container5');
    continuebtn = document.getElementById('goStory4');
    index = 0;
    document.getElementById("goStory3").classList.remove('show-continue-btn');
    const div = document.getElementById("story3CardContainer")
    div.classList.add('show-card');
    div.scrollIntoView({ behavior: 'smooth', block: 'start' });
    typeChar();
    confetti({
        particleCount: 80,
        angle: 90,
        spread: 45,
        origin: { x: 0.5, y: 1 }
    });

}
function goStory4() {
    text = `
Mẹ ơi,
Cuộc đời con là một chuyến hành trình dài…
Và mẹ chính là người đồng hành đầu tiên – cũng là mãi mãi,
Từ những bước chập chững đầu đời, đến những lần con mỏi mệt giữa phố đông.

Con viết những dòng này như viết lên trang ký ức,
Từng kỷ niệm – Hồ Tràm, Tết đoàn viên, đảo Bình Ba…
Từng nơi con đi qua, từng nơi có mẹ cùng hiện diện,
Đều trở thành ánh sáng âm thầm nhưng rực rỡ nhất trong tim con.

Con chẳng thể nào đong đếm được những hy sinh mẹ đã trải,
Cũng không thể gom hết yêu thương trong lòng để diễn tả hết…
Chỉ mong trong ngày sinh nhật này,
Mẹ cảm nhận được tình yêu chân thành mà con gửi về –
Từ từng nét chữ, từng hơi thở, từng nhịp tim run rẩy.

💌 Chúc mẹ tuổi mới nhiều yêu thương hơn tuổi cũ,
Nhiều tiếng cười hơn ngày hôm qua,
Và nhiều niềm vui bé xíu nhưng đủ làm mắt mẹ long lanh…

Con sẽ mãi là con trai bé nhỏ của mẹ –
Dù đi xa đến đâu, lòng vẫn luôn hướng về mẹ.
Mẹ chính là nhà – là chốn con trở về, là bình yên bất tận trong đời.

🎂 Chúc mừng sinh nhật mẹ yêu! 🎂
`;
    clickSound.currentTime = 0; // reset để phát lại từ đầu
    clickSound.play();
    container = document.getElementById('container6');
    continuebtn = document.getElementById('goStory5');
    index = 0;
    document.getElementById("goStory4").classList.remove('show-continue-btn');
    const div = document.getElementById("story4CardContainer")
    div.classList.add('show-card');
    div.scrollIntoView({ behavior: 'smooth', block: 'start' });
    typeChar();
    setInterval(() => {
        confetti({
            particleCount: 5,
            startVelocity: 0,
            ticks: 300,
            origin: {
                x: Math.random(),
                y: 0
            },
            colors: ['#fce4ec', '#e1bee7', '#d1c4e9'],
            shapes: ['square'],
            scalar: 0.8
        });
    }, 200);

}
function typeChar() {

    if (index < text.length) {
        const char = text[index];
        const span = document.createElement('span');
        span.textContent = char;
        span.classList.add('char');
        container.appendChild(span);

        setTimeout(() => {
            span.classList.add('visible');

            // Auto scroll khi có thêm chữ
            span.scrollIntoView({ behavior: 'smooth', block: 'center' });

            index++;
            typeChar();
        }, 30); // tốc độ từng chữ
    } else {
        // Khi hoàn thành hiện nút "Tiếp tục"
        continuebtn.classList.add('show-continue-btn');
        continuebtn.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
}

window.goWish = goWish;
window.goStory1 = goStory1;
window.goStory2 = goStory2;
window.goStory3 = goStory3;
window.goStory4 = goStory4;