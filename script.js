const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth; canvas.height = window.innerHeight;

const chars = "SURMANCODEHUB0123456789";
const fontSize = 16;
const columns = canvas.width / fontSize;
const drops = Array(Math.floor(columns)).fill(1);
let mouseX = 0, mouseY = 0;

window.addEventListener('mousemove', (e) => { mouseX = e.clientX; mouseY = e.clientY; });

function draw() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Mouse interaction logic
        const dist = Math.hypot(x - mouseX, y - mouseY);
        if (dist < 100) {
            ctx.fillStyle = `hsl(${Math.random() * 360}, 100%, 50%)`;
            ctx.font = "bold 20px monospace";
        } else {
            ctx.fillStyle = "#00ffcc";
            ctx.font = "16px monospace";
        }

        ctx.fillText(text, x, y);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
    }
}
setInterval(draw, 35);