 const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

// دالة لإنشاء جسيمات القلب
function createHeart() {
    for (let i = 0; i < 1500; i++) { // زيادة العدد لشكل أكثف
        const angle = Math.random() * Math.PI * 2;
        // معادلة القلب الاحترافية
        const x = 16 * Math.pow(Math.sin(angle), 3);
        const y = -(13 * Math.cos(angle) - 5 * Math.cos(2 * angle) - 2 * Math.cos(3 * angle) - Math.cos(4 * angle));
        
        particles.push({
            x: canvas.width / 2,
            y: canvas.height / 2,
            targetX: canvas.width / 2 + x * 15, // تكبير الحجم
            targetY: canvas.height / 2 + y * 15 - 50,
            size: Math.random() * 2 + 1,
            speed: Math.random() * 0.05 + 0.02
        });
    }
}

function draw() {
    // خلفية شفافة بسيطة لعمل تأثير الـ Trail (التوشيح)
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
        // الحركة (نفس المنطق بتاعك مع تحسين)
        p.x += (p.targetX - p.x) * p.speed;
        p.y += (p.targetY - p.y) * p.speed;

        // إضافة اللمعة للجسيمات
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#ff6b9d";
        ctx.fillStyle = "#ffb6c1";
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
    });

    requestAnimationFrame(draw);
}

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

createHeart();
draw();