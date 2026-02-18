
const rewards = [
    // Fortune & Blessings
    { type: 'text', content: 'Gong Xi Fa Cai! Wishing you wealth and prosperity! 🧧' },
    { type: 'text', content: 'May your Year of the Horse gallop towards success! 🐴✨' },
    { type: 'text', content: 'Abundance and joy fill your 2026! 🎊' },
    { type: 'text', content: 'Fortune smiles upon you today! Keep shining! 🌟' },
    { type: 'text', content: '888! Triple fortune is yours today! 🎰' },
    { type: 'text', content: 'May joy and happiness fill every corner of your year! ✨' },
    { type: 'text', content: 'A golden year awaits you — ride it like a champion horse! 🏇' },
    { type: 'text', content: 'The Horse brings strength and freedom. Embrace it! �💪' },
    { type: 'text', content: 'Xin Nian Kuai Le! Happy New Year 2026! 🎆' },
    { type: 'text', content: 'Your luck meter just hit 100%. Go conquer the world! 🌍🔥' },

    // Funny / Troll
    { type: 'text', content: 'Congrats! You won a one-way ticket to the future... on foot. 🚶' },
    { type: 'text', content: 'It\'s empty, just like your wallet after holiday shopping. 💔' },
    { type: 'text', content: 'Congratulations! You\'ve won... a heartfelt thank you. 🙏' },
    { type: 'text', content: 'The money was spent on snacks. Sorry not sorry! 🍡' },
    { type: 'text', content: 'Oops! Nothing here. The horse ate it. 🐴😅' },
    { type: 'text', content: 'Better luck next year! Just kidding... maybe. 🤪' },
    { type: 'text', content: 'You won an invisible gold bar! Can you feel it? 🏅' },
    { type: 'text', content: 'Plot twist: the real angpao was inside you all along. 🧘' },
    { type: 'text', content: 'Error 404: Fortune not found. Please try again! 💻' },
    { type: 'text', content: 'Loading your fortune... just kidding, it crashed. 😂' },

    // Wisdom & Motivation
    { type: 'text', content: 'The real treasure was the friends we made along the way. ❤️' },
    { type: 'text', content: 'Patience! Good fortune is on its way... eventually. ⏳' },
    { type: 'text', content: 'A wise dragon once said: "Keep trying and never give up." 🐉' },
    { type: 'text', content: 'Ride through life like a wild horse — free and fearless! 🌄' },
    { type: 'text', content: 'Small steps lead to great journeys. Keep going! 👣' },
    { type: 'text', content: 'Today is your day. Make it legendary! 🦁' },

    // Raiku Special (unique golden envelope + surprise animation)
    { type: 'text', special: true, content: 'Raiku wishes you a prosperous Year of the Horse! 🐴🧧' },
    { type: 'text', special: true, content: 'Powered by Raiku, fortune delivered at lightning speed! ⚡' },
    { type: 'text', special: true, content: 'You found a rare Raiku fortune! Share the luck! 🍀' },
    { type: 'text', special: true, content: 'Raiku says: 2026 is YOUR year. Go get it!' },
    { type: 'text', special: true, content: 'Jackpot! You just unlocked a photo of MIC\'s feet! 🦶📸' },
    { type: 'text', special: true, content: 'You Are Inevitable. Nothing can stop you this year! 💀🔥' },
];

const envelope = document.getElementById('envelope');
const envelopeWrapper = document.getElementById('envelopeWrapper');
const letter = document.getElementById('letter');
const rewardText = document.getElementById('rewardText');
const rewardImage = document.getElementById('rewardImage');
const resetBtn = document.getElementById('resetBtn');
const confettiContainer = document.getElementById('confettiContainer');
const downloadBtn = document.getElementById('downloadBtn');
const shareBtn = document.getElementById('shareBtn');
const actionButtons = document.getElementById('actionButtons');

let isOpen = false;
let currentReward = null;

function getRandomReward() {
    return rewards[Math.floor(Math.random() * rewards.length)];
}

function createConfetti() {
    const colors = ['#c0fe38', '#ffb702', '#ff0000', '#ffd966', '#e63946', '#fff', '#a8e626'];
    const shapes = ['circle', 'square', 'triangle'];

    for (let i = 0; i < 70; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');

        const color = colors[Math.floor(Math.random() * colors.length)];
        const shape = shapes[Math.floor(Math.random() * shapes.length)];
        const size = Math.random() * 10 + 5;
        const left = Math.random() * 100;
        const duration = Math.random() * 2 + 2;
        const delay = Math.random() * 0.8;

        confetti.style.left = `${left}%`;
        confetti.style.width = `${size}px`;
        confetti.style.height = `${size}px`;
        confetti.style.backgroundColor = color;
        confetti.style.animationDuration = `${duration}s`;
        confetti.style.animationDelay = `${delay}s`;
        confetti.style.top = '-10px';

        if (shape === 'circle') {
            confetti.style.borderRadius = '50%';
        } else if (shape === 'triangle') {
            confetti.style.width = '0';
            confetti.style.height = '0';
            confetti.style.backgroundColor = 'transparent';
            confetti.style.borderLeft = `${size / 2}px solid transparent`;
            confetti.style.borderRight = `${size / 2}px solid transparent`;
            confetti.style.borderBottom = `${size}px solid ${color}`;
        }

        confettiContainer.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, (duration + delay) * 1000 + 200);
    }
}

function generateShareImage() {
    return new Promise((resolve) => {
        const c = document.createElement('canvas');
        const w = 600;
        const h = 800;
        c.width = w;
        c.height = h;
        const cx = c.getContext('2d');

        const isSpecial = currentReward && currentReward.special === true;

        const bgGrad = cx.createRadialGradient(w / 2, 0, 0, w / 2, h / 2, h);
        if (isSpecial) {
            bgGrad.addColorStop(0, '#1a1400');
            bgGrad.addColorStop(0.5, '#0f0a00');
            bgGrad.addColorStop(1, '#050300');
        } else {
            bgGrad.addColorStop(0, '#1a0808');
            bgGrad.addColorStop(0.5, '#0a0f02');
            bgGrad.addColorStop(1, '#050a00');
        }
        cx.fillStyle = bgGrad;
        cx.fillRect(0, 0, w, h);

        for (let i = 0; i < 60; i++) {
            const px = Math.random() * w;
            const py = Math.random() * h;
            const ps = Math.random() * 2 + 0.5;
            const po = Math.random() * 0.3 + 0.1;
            cx.beginPath();
            cx.arc(px, py, ps, 0, Math.PI * 2);
            const normalColors = ['192,254,56', '255,183,2', '230,57,70'];
            const goldenColors = ['255,215,0', '255,183,2', '255,236,128', '192,254,56'];
            const dotColors = isSpecial ? goldenColors : normalColors;
            cx.fillStyle = `rgba(${dotColors[Math.floor(Math.random() * dotColors.length)]}, ${po})`;
            cx.fill();
        }

        if (isSpecial) {
            const glow = cx.createRadialGradient(w / 2, 300, 20, w / 2, 300, 250);
            glow.addColorStop(0, 'rgba(255, 215, 0, 0.15)');
            glow.addColorStop(1, 'transparent');
            cx.fillStyle = glow;
            cx.fillRect(0, 50, w, 500);
        }

        if (isSpecial) {
            cx.save();
            const sBadgeW = 200;
            const sBadgeH = 28;
            const sBadgeX = w / 2 - sBadgeW / 2;
            const sBadgeY = 10;
            const sBadgeGrad = cx.createLinearGradient(sBadgeX, 0, sBadgeX + sBadgeW, 0);
            sBadgeGrad.addColorStop(0, '#b8860b');
            sBadgeGrad.addColorStop(0.5, '#ffd700');
            sBadgeGrad.addColorStop(1, '#b8860b');
            cx.fillStyle = sBadgeGrad;
            cx.beginPath();
            cx.roundRect(sBadgeX, sBadgeY, sBadgeW, sBadgeH, 14);
            cx.fill();
            cx.fillStyle = '#1a1400';
            cx.font = 'bold 11px Inter, Poppins, sans-serif';
            cx.textAlign = 'center';
            cx.fillText('⭐ RAIKU SPECIAL ⭐', w / 2, sBadgeY + 19);
            cx.restore();
        }

        cx.save();
        const badgeW = 220;
        const badgeH = 32;
        const badgeX = w / 2 - badgeW / 2;
        const badgeY = isSpecial ? 48 : 35;
        cx.fillStyle = '#c0fe38';
        cx.beginPath();
        cx.roundRect(badgeX, badgeY, badgeW, badgeH, 16);
        cx.fill();
        cx.fillStyle = '#050a00';
        cx.font = 'bold 13px Inter, Poppins, sans-serif';
        cx.textAlign = 'center';
        cx.fillText('🐴 YEAR OF THE HORSE 2026', w / 2, badgeY + 21);
        cx.restore();

        const titleY = isSpecial ? 138 : 125;
        cx.font = '900 52px "Noto Serif SC", serif';
        cx.fillStyle = isSpecial ? '#ffd700' : '#c0fe38';
        cx.textAlign = 'center';
        cx.shadowColor = isSpecial ? 'rgba(255, 215, 0, 0.6)' : 'rgba(192, 254, 56, 0.5)';
        cx.shadowBlur = 15;
        cx.fillText('恭 喜 发 财', w / 2, titleY);
        cx.shadowBlur = 0;

        cx.font = '700 18px Poppins, sans-serif';
        cx.fillStyle = '#ffd966';
        cx.fillText('GONG XI FA CAI', w / 2, titleY + 33);

        const envW = 280;
        const envH = 200;
        const envX = w / 2 - envW / 2;
        const envY = isSpecial ? 210 : 195;

        const envGrad = cx.createLinearGradient(envX, envY, envX + envW, envY + envH);
        if (isSpecial) {
            envGrad.addColorStop(0, '#ffd700');
            envGrad.addColorStop(0.3, '#daa520');
            envGrad.addColorStop(0.6, '#b8860b');
            envGrad.addColorStop(1, '#cd7f32');
        } else {
            envGrad.addColorStop(0, '#ef3340');
            envGrad.addColorStop(0.5, '#c1121f');
            envGrad.addColorStop(1, '#8b0000');
        }

        if (isSpecial) {
            cx.shadowColor = 'rgba(255, 215, 0, 0.4)';
            cx.shadowBlur = 30;
        }

        cx.fillStyle = envGrad;
        cx.beginPath();
        cx.roundRect(envX, envY, envW, envH, [0, 0, 10, 10]);
        cx.fill();
        cx.shadowBlur = 0;

        cx.strokeStyle = isSpecial ? 'rgba(255, 255, 255, 0.35)' : 'rgba(192, 254, 56, 0.3)';
        cx.lineWidth = 1.5;
        cx.beginPath();
        cx.roundRect(envX + 5, envY + 5, envW - 10, envH - 10, 5);
        cx.stroke();

        cx.fillStyle = isSpecial ? '#b8860b' : '#8b0000';
        cx.beginPath();
        cx.moveTo(envX, envY);
        cx.lineTo(envX + envW, envY);
        cx.lineTo(w / 2, envY - 90);
        cx.closePath();
        cx.fill();

        cx.beginPath();
        cx.arc(w / 2, envY + envH / 2, 35, 0, Math.PI * 2);
        cx.strokeStyle = isSpecial ? '#ffffff' : '#ffb702';
        cx.lineWidth = 2;
        cx.stroke();
        cx.shadowColor = isSpecial ? 'rgba(255, 255, 255, 0.5)' : 'rgba(255, 183, 2, 0.4)';
        cx.shadowBlur = 12;
        cx.stroke();
        cx.shadowBlur = 0;

        cx.font = '900 38px "Noto Serif SC", serif';
        cx.fillStyle = isSpecial ? '#ffffff' : '#ffb702';
        cx.textAlign = 'center';
        if (isSpecial) {
            cx.shadowColor = 'rgba(255, 255, 255, 0.5)';
            cx.shadowBlur = 10;
        }
        cx.fillText('福', w / 2, envY + envH / 2 + 14);
        cx.shadowBlur = 0;

        const cardW = 260;
        const cardH = 220;
        const cardX = w / 2 - cardW / 2;
        const cardY = isSpecial ? 435 : 420;

        cx.fillStyle = '#fffef5';
        cx.shadowColor = isSpecial ? 'rgba(255, 215, 0, 0.2)' : 'rgba(0,0,0,0.15)';
        cx.shadowBlur = 15;
        cx.beginPath();
        cx.roundRect(cardX, cardY, cardW, cardH, 8);
        cx.fill();
        cx.shadowBlur = 0;

        if (isSpecial) {
            cx.strokeStyle = 'rgba(218, 165, 32, 0.3)';
            cx.lineWidth = 1;
            cx.beginPath();
            cx.roundRect(cardX, cardY, cardW, cardH, 8);
            cx.stroke();
        }

        const decGrad = cx.createLinearGradient(cardX + 20, 0, cardX + cardW - 20, 0);
        decGrad.addColorStop(0, 'transparent');
        if (isSpecial) {
            decGrad.addColorStop(0.3, '#b8860b');
            decGrad.addColorStop(0.5, '#ffd700');
            decGrad.addColorStop(0.7, '#b8860b');
        } else {
            decGrad.addColorStop(0.3, '#c0fe38');
            decGrad.addColorStop(0.5, '#e63946');
            decGrad.addColorStop(0.7, '#ffb702');
        }
        decGrad.addColorStop(1, 'transparent');
        cx.fillStyle = decGrad;
        cx.fillRect(cardX + 20, cardY + 15, cardW - 40, 3);
        cx.fillRect(cardX + 20, cardY + cardH - 18, cardW - 40, 3);

        if (currentReward) {
            cx.fillStyle = isSpecial ? '#b8860b' : '#c1121f';
            cx.font = 'bold 18px Poppins, sans-serif';
            cx.textAlign = 'center';

            const maxW = cardW - 40;
            const words = currentReward.content.split(' ');
            const lines = [];
            let line = '';
            for (const word of words) {
                const test = line + (line ? ' ' : '') + word;
                if (cx.measureText(test).width > maxW && line) {
                    lines.push(line);
                    line = word;
                } else {
                    line = test;
                }
            }
            lines.push(line);

            const lineH = 26;
            const startY = cardY + cardH / 2 - ((lines.length - 1) * lineH) / 2;
            lines.forEach((l, i) => {
                cx.fillText(l, w / 2, startY + i * lineH);
            });
        }

        const lineGrad = cx.createLinearGradient(w / 2 - 80, 0, w / 2 + 80, 0);
        lineGrad.addColorStop(0, 'transparent');
        lineGrad.addColorStop(0.5, isSpecial ? 'rgba(255, 215, 0, 0.3)' : 'rgba(192, 254, 56, 0.3)');
        lineGrad.addColorStop(1, 'transparent');
        cx.fillStyle = lineGrad;
        cx.fillRect(w / 2 - 80, 700, 160, 1);

        cx.fillStyle = isSpecial ? 'rgba(255, 215, 0, 0.6)' : 'rgba(192, 254, 56, 0.6)';
        cx.font = '600 11px Inter, Poppins, sans-serif';
        cx.textAlign = 'center';
        cx.fillText('Powered by RAIKU', w / 2, 720);

        cx.fillStyle = isSpecial ? 'rgba(255, 215, 0, 0.4)' : 'rgba(192, 254, 56, 0.4)';
        cx.font = '500 12px Inter, Poppins, sans-serif';
        cx.fillText('angpao.raiku.space', w / 2, 740);

        resolve(c.toDataURL('image/png'));
    });
}

async function downloadImage() {
    const dataUrl = await generateShareImage();
    const link = document.createElement('a');
    link.download = 'raiku-angpao-2026.png';
    link.href = dataUrl;
    link.click();
}

function shareToX() {
    const fortune = currentReward ? currentReward.content : '';
    const tweetText = `🧧 Gong Xi Fa Cai! Happy Chinese New Year 2026! 🐴\n\nI just opened my lucky Angpao and got:\n"${fortune}"\n\n🎊 Try your luck too!\n🔗 angpao.raiku.space\n\n#GongXiFaCai #ChineseNewYear2026 #YearOfTheHorse #Raiku`;

    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
    window.open(twitterUrl, '_blank', 'width=600,height=400');
}

function createGoldenBurst() {
    const burstContainer = document.getElementById('confettiContainer');
    const colors = ['#ffb702', '#ffd966', '#c0fe38', '#fff', '#ffec80'];

    const flash = document.createElement('div');
    flash.className = 'screen-flash';
    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 800);

    for (let i = 0; i < 40; i++) {
        const star = document.createElement('div');
        star.className = 'golden-star';
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = Math.random() * 8 + 4;
        const angle = (Math.PI * 2 * i) / 40;
        const distance = Math.random() * 250 + 100;
        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance;
        const duration = Math.random() * 0.8 + 0.6;

        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.backgroundColor = color;
        star.style.left = '50%';
        star.style.top = '50%';
        star.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        star.style.boxShadow = `0 0 ${size * 2}px ${color}`;
        star.style.setProperty('--dx', `${dx}px`);
        star.style.setProperty('--dy', `${dy}px`);
        star.style.animationDuration = `${duration}s`;

        burstContainer.appendChild(star);
        setTimeout(() => star.remove(), duration * 1000 + 100);
    }

    const goldenColors = ['#ffb702', '#ffd966', '#c0fe38', '#ffec80', '#fff'];
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        const color = goldenColors[Math.floor(Math.random() * goldenColors.length)];
        const size = Math.random() * 12 + 4;
        const left = Math.random() * 100;
        const duration = Math.random() * 2.5 + 1.5;
        const delay = Math.random() * 1;

        confetti.style.left = `${left}%`;
        confetti.style.width = `${size}px`;
        confetti.style.height = `${size}px`;
        confetti.style.backgroundColor = color;
        confetti.style.animationDuration = `${duration}s`;
        confetti.style.animationDelay = `${delay}s`;
        confetti.style.top = '-10px';
        confetti.style.boxShadow = `0 0 ${size}px ${color}`;
        confetti.style.borderRadius = Math.random() > 0.3 ? '50%' : '0';

        burstContainer.appendChild(confetti);
        setTimeout(() => confetti.remove(), (duration + delay) * 1000 + 200);
    }
}

function openEnvelope() {
    if (isOpen) return;
    isOpen = true;

    currentReward = getRandomReward();
    const isSpecial = currentReward.special === true;

    if (isSpecial) {
        envelope.classList.add('golden');
        envelopeWrapper.classList.add('shake-special');
    } else {
        envelopeWrapper.classList.add('shake');
    }

    const shakeDelay = isSpecial ? 1200 : 600;

    setTimeout(() => {
        envelopeWrapper.classList.remove('shake');
        envelopeWrapper.classList.remove('shake-special');

        if (currentReward.type === 'text') {
            rewardText.textContent = currentReward.content;
            rewardText.style.display = 'block';
            rewardText.classList.remove('mystery');
            if (isSpecial) {
                rewardText.classList.add('special-text');
            }
            rewardImage.classList.add('hidden');
        } else if (currentReward.type === 'image') {
            rewardImage.src = currentReward.content;
            rewardImage.classList.remove('hidden');
            rewardText.style.display = 'none';
        }

        envelope.classList.add('open');

        setTimeout(() => {
            if (isSpecial) {
                createGoldenBurst();
            } else {
                createConfetti();
            }
        }, 300);

        setTimeout(() => {
            resetBtn.classList.add('visible');
            actionButtons.classList.add('visible');
        }, isSpecial ? 1200 : 900);

    }, shakeDelay);
}

function resetEnvelope() {
    isOpen = false;
    currentReward = null;
    envelope.classList.remove('open');
    envelope.classList.remove('golden');
    resetBtn.classList.remove('visible');
    actionButtons.classList.remove('visible');
    rewardText.classList.remove('special-text');

    setTimeout(() => {
        rewardText.textContent = '???';
        rewardText.classList.add('mystery');
    }, 700);
}

envelopeWrapper.addEventListener('click', openEnvelope);
resetBtn.addEventListener('click', resetEnvelope);
downloadBtn.addEventListener('click', downloadImage);
shareBtn.addEventListener('click', shareToX);

const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2.5 + 0.5;
        this.speedY = -(Math.random() * 0.4 + 0.1);
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.5 + 0.1;
        this.fadeDirection = Math.random() > 0.5 ? 1 : -1;

        const colorRand = Math.random();
        if (colorRand < 0.55) {
            this.baseColor = [192, 254, 56]; // Neon green (dominant)
        } else if (colorRand < 0.75) {
            this.baseColor = [255, 183, 2]; // Gold
        } else if (colorRand < 0.90) {
            this.baseColor = [230, 57, 70]; // Red
        } else {
            this.baseColor = [255, 255, 255]; // White
        }

        this.color = `rgba(${this.baseColor[0]}, ${this.baseColor[1]}, ${this.baseColor[2]}, ${this.opacity})`;
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX;

        this.opacity += this.fadeDirection * 0.005;
        if (this.opacity >= 0.6) this.fadeDirection = -1;
        if (this.opacity <= 0.05) this.fadeDirection = 1;

        this.color = `rgba(${this.baseColor[0]}, ${this.baseColor[1]}, ${this.baseColor[2]}, ${this.opacity})`;

        if (this.y < -10 || this.x < -10 || this.x > canvas.width + 10) {
            this.reset();
            this.y = canvas.height + 10;
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();

        if (this.size > 1.2) {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.baseColor[0]}, ${this.baseColor[1]}, ${this.baseColor[2]}, ${this.opacity * 0.12})`;
            ctx.fill();
        }
    }
}

const particleCount = Math.min(90, Math.floor(window.innerWidth * window.innerHeight / 12000));
const particles = [];
for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
}

// Animation loop
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}

animate();
