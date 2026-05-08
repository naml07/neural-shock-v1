const canvas = document.getElementById('neural-canvas');
const ctx = canvas.getContext('2d');
const terminalBody = document.getElementById('terminal-body');
const startBtn = document.getElementById('start-scan');
const modal = document.getElementById('modal');
const closeModal = document.getElementById('close-modal');

let width, height, particles;

function initCanvas() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
    particles = [];
    for (let i = 0; i < 50; i++) {
        particles.push(new Particle());
    }
}

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 1;
        this.vy = (Math.random() - 0.5) * 1;
        this.radius = Math.random() * 2 + 1;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#00f2ff';
        ctx.fill();
    }
}

function animate() {
    ctx.clearRect(0, 0, width, height);
    
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 100) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(0, 242, 255, ${1 - dist / 100})`;
                ctx.lineWidth = 0.5;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }

    particles.forEach(p => {
        p.update();
        p.draw();
    });

    requestAnimationFrame(animate);
}

const log = (text, delay = 0) => {
    return new Promise(resolve => {
        setTimeout(() => {
            const p = document.createElement('p');
            p.className = 'line';
            p.innerHTML = `> ${text}`;
            terminalBody.appendChild(p);
            terminalBody.scrollTop = terminalBody.scrollHeight;
            resolve();
        }, delay);
    });
};

const typeEffect = async (text, delay = 50) => {
    const p = document.createElement('p');
    p.className = 'line';
    p.innerHTML = '> ';
    terminalBody.appendChild(p);
    
    for (let char of text) {
        p.innerHTML += char;
        terminalBody.scrollTop = terminalBody.scrollHeight;
        await new Promise(r => setTimeout(r, delay));
    }
};

startBtn.addEventListener('click', async () => {
    startBtn.disabled = true;
    startBtn.style.opacity = '0.5';
    startBtn.innerText = 'SCAN EN COURS...';

    await log('ACCÈS AUX COUCHES INFÉRIEURES...', 500);
    await log('INTERCEPTION DES PAQUETS UDP...', 800);
    await typeEffect('RECHERCHE D\'EMPREINTES BIOMÉTRIQUES DANS LE FLUX RÉSEAU...');
    await log('CIBLE DÉTECTÉE.', 1000);
    await log('SYSTÈME NERVEUX CARTOGRAPHIÉ.', 500);
    await typeEffect('EXTRACTION DES DONNÉES DE CONSCIENCE...');
    await log('ERREUR : PROTECTION NIVEAU 7 DÉTECTÉE.', 1200);
    await log('BYPASSING...', 200);
    await log('BYPASSING...', 200);
    await log('ACCÈS ACCORDÉ.', 1000);
    
    setTimeout(() => {
        document.getElementById('subject-name').innerText = 'INVITÉ_UNIQUE_' + Math.floor(Math.random() * 9999);
        document.getElementById('cognitive-score').innerText = Math.floor(Math.random() * 40 + 60) + '%';
        modal.classList.remove('hidden');
    }, 1500);
});

closeModal.addEventListener('click', () => {
    modal.classList.add('hidden');
    startBtn.disabled = false;
    startBtn.style.opacity = '1';
    startBtn.innerText = 'INITIALISER LA SYNCHRONISATION';
});

window.addEventListener('resize', initCanvas);
initCanvas();
animate();

log('CANAL SÉCURISÉ ÉTABLI.', 1000);
log('ATTENTE D\'INSTRUCTION...', 2000);