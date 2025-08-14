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

container = document.getElementById('container3');

index = 0;
function goStory1()
{
    document.getElementById("goStory1").classList.remove('show-continue-btn');
    const div = document.getElementById("story1CardContainer")
    div.classList.add('show-card');
    div.scrollIntoView({ behavior: 'smooth', block: 'start' });
    typeChar();
    document.getElementById('goStory2').classList.add('show-continue-btn');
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
        }, 3); // tốc độ từng chữ
    } else {
        // Khi hoàn thành hiện nút "Tiếp tục"
        document.getElementById('goStory2').classList.add('show-continue-btn');
        document.getElementById('goStory2').scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
}
