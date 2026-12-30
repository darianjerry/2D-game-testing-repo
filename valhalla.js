const canvas = document.getElementById('slingCanvas');
const ctx = canvas.getContext('2d');
const app = document.getElementById('viking-app');

const lvlVal = document.getElementById('lvl-val');
const scoreVal = document.getElementById('score-val');
const ammoVal = document.getElementById('ammo-val');
const restartBtn = document.getElementById('restart-btn');
const overlay = document.getElementById('overlay');
const overlayTitle = document.getElementById('overlay-title');
const overlaySub = document.getElementById('overlay-sub');
const primaryBtn = document.getElementById('primary-btn');
const nextBtn = document.getElementById('next-btn');

const W = 900;
const H = 500;
const GROUND_Y = 445;
const SLING_X = 165;
const SLING_Y = 345;
const MAX_PULL = 112;
const GRAVITY = 0.42;
const SAVE_KEY = 'valhalla_sling_save_v1';

const MONSTER_TYPES = {
    troll: { r: 19, hp: 2, pts: 300, color: '#56cfe1', stroke: '#0d1b2a', horn: '#e0a458' },
    draugr: { r: 22, hp: 3, pts: 500, color: '#9d4edd', stroke: '#10002b', horn: '#ffbe0b' },
    imp: { r: 13, hp: 1, pts: 250, color: '#80ed99', stroke: '#081c15', horn: '#f72585' }
};

const LEVELS = [
    {
        name: 'Timber Outpost',
        ammo: 4,
        starThresholds: [900, 1300, 1650],
        blocks: [
            { x: 580, y: 395, w: 22, h: 100, type: 'wood' },
            { x: 690, y: 395, w: 22, h: 100, type: 'stone' },
            { x: 635, y: 334, w: 138, h: 22, type: 'wood' },
            { x: 775, y: 395, w: 22, h: 100, type: 'wood' },
            { x: 735, y: 334, w: 102, h: 20, type: 'wood' }
        ],
        enemies: [
            { x: 635, y: 426, kind: 'troll' },
            { x: 635, y: 310, kind: 'imp' },
            { x: 735, y: 426, kind: 'troll' }
        ]
    },
    {
        name: 'Twin Gates',
        ammo: 4,
        starThresholds: [1300, 1800, 2250],
        blocks: [
            { x: 535, y: 395, w: 22, h: 100, type: 'stone' },
            { x: 635, y: 395, w: 22, h: 100, type: 'wood' },
            { x: 735, y: 395, w: 22, h: 100, type: 'stone' },
            { x: 825, y: 395, w: 22, h: 100, type: 'wood' },
            { x: 585, y: 334, w: 124, h: 22, type: 'wood' },
            { x: 685, y: 334, w: 124, h: 22, type: 'stone' },
            { x: 780, y: 334, w: 112, h: 22, type: 'wood' },
            { x: 685, y: 273, w: 22, h: 100, type: 'wood' }
        ],
        enemies: [
            { x: 585, y: 426, kind: 'troll' },
            { x: 685, y: 423, kind: 'draugr' },
            { x: 780, y: 426, kind: 'troll' },
            { x: 585, y: 310, kind: 'imp' },
            { x: 780, y: 310, kind: 'imp' }
        ]
    },
    {
        name: 'Stone Keep',
        ammo: 5,
        starThresholds: [1800, 2400, 2900],
        blocks: [
            { x: 520, y: 395, w: 22, h: 100, type: 'stone' },
            { x: 615, y: 395, w: 22, h: 100, type: 'wood' },
            { x: 710, y: 395, w: 22, h: 100, type: 'wood' },
            { x: 805, y: 395, w: 22, h: 100, type: 'stone' },
            { x: 567, y: 334, w: 118, h: 22, type: 'stone' },
            { x: 662, y: 334, w: 118, h: 22, type: 'wood' },
            { x: 757, y: 334, w: 118, h: 22, type: 'stone' },
            { x: 662, y: 273, w: 118, h: 22, type: 'stone' }
        ],
        enemies: [
            { x: 567, y: 423, kind: 'draugr' },
            { x: 662, y: 426, kind: 'troll' },
            { x: 757, y: 423, kind: 'draugr' },
            { x: 567, y: 310, kind: 'imp' },
            { x: 662, y: 304, kind: 'troll' },
            { x: 757, y: 310, kind: 'imp' }
        ]
    },
    {
        name: 'Draugr Citadel',
        ammo: 5,
        starThresholds: [2100, 2750, 3300],
        blocks: [
            { x: 505, y: 395, w: 22, h: 100, type: 'stone' },
            { x: 600, y: 395, w: 22, h: 100, type: 'stone' },
            { x: 695, y: 395, w: 22, h: 100, type: 'wood' },
            { x: 790, y: 395, w: 22, h: 100, type: 'stone' },
            { x: 860, y: 395, w: 20, h: 100, type: 'wood' },
            { x: 552, y: 334, w: 118, h: 22, type: 'wood' },
            { x: 647, y: 334, w: 118, h: 22, type: 'stone' },
            { x: 742, y: 334, w: 118, h: 22, type: 'wood' },
            { x: 647, y: 273, w: 22, h: 100, type: 'stone' },
            { x: 742, y: 273, w: 22, h: 100, type: 'wood' },
            { x: 695, y: 214, w: 122, h: 20, type: 'stone' }
        ],
        enemies: [
            { x: 552, y: 423, kind: 'draugr' },
            { x: 647, y: 426, kind: 'troll' },
            { x: 742, y: 423, kind: 'draugr' },
            { x: 825, y: 432, kind: 'imp' },
            { x: 552, y: 310, kind: 'imp' },
            { x: 695, y: 304, kind: 'troll' },
            { x: 695, y: 191, kind: 'imp' }
        ]
    },
    {
        name: 'Jotunheim Throne',
        ammo: 6,
        starThresholds: [2500, 3200, 3900],
        blocks: [
            { x: 495, y: 395, w: 22, h: 100, type: 'stone' },
            { x: 590, y: 395, w: 22, h: 100, type: 'stone' },
            { x: 685, y: 395, w: 22, h: 100, type: 'stone' },
            { x: 780, y: 395, w: 22, h: 100, type: 'stone' },
            { x: 865, y: 395, w: 20, h: 100, type: 'stone' },
            { x: 542, y: 334, w: 118, h: 22, type: 'stone' },
            { x: 637, y: 334, w: 118, h: 22, type: 'wood' },
            { x: 732, y: 334, w: 118, h: 22, type: 'stone' },
            { x: 822, y: 334, w: 104, h: 22, type: 'wood' },
            { x: 637, y: 273, w: 120, h: 22, type: 'stone' },
            { x: 732, y: 273, w: 120, h: 22, type: 'stone' }
        ],
        enemies: [
            { x: 542, y: 423, kind: 'draugr' },
            { x: 637, y: 423, kind: 'draugr' },
            { x: 732, y: 423, kind: 'draugr' },
            { x: 822, y: 426, kind: 'troll' },
            { x: 542, y: 310, kind: 'imp' },
            { x: 637, y: 304, kind: 'troll' },
            { x: 732, y: 304, kind: 'troll' }
        ]
    }
];

let levelIdx = 0;
let score = 0;
let ammoLeft = 4;
let shotsFired = 0;
let shotCombo = 0;
let playing = false;
let dragging = false;
let shake = 0;

let projectile = null;
let blocks = [];
let enemies = [];
let particles = [];
let popups = [];
let dragPos = { x: SLING_X, y: SLING_Y };
let idleTimer = 0;

function loadSave() {
    try {
        const raw = localStorage.getItem(SAVE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            return {
                name: parsed.name || 'Ragnar',
                bestScore: parsed.bestScore || 0,
                levelStars: parsed.levelStars || {},
                levelScores: parsed.levelScores || {}
            };
        }
    } catch (e) {}
    return { name: 'Ragnar', bestScore: 0, levelStars: {}, levelScores: {} };
}

function saveProgress(lvl, currentScore, stars) {
    try {
        const data = loadSave();
        if (currentScore > (data.bestScore || 0)) data.bestScore = currentScore;
        if (currentScore > (data.levelScores[lvl] || 0)) data.levelScores[lvl] = currentScore;
        if (stars > (data.levelStars[lvl] || 0)) data.levelStars[lvl] = stars;
        localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    } catch (e) {}
}

function loadLevel(idx) {
    levelIdx = ((idx % LEVELS.length) + LEVELS.length) % LEVELS.length;
    const def = LEVELS[levelIdx];
    score = 0;
    ammoLeft = def.ammo;
    shotsFired = 0;
    shotCombo = 0;
    blocks = def.blocks.map(b => ({
        x: b.x,
        y: b.y,
        w: b.w,
        h: b.h,
        type: b.type,
        hp: b.type === 'stone' ? 4 : 2,
        vx: 0,
        vy: 0,
        awake: false,
        fallen: false
    }));
    enemies = def.enemies.map(e => {
        const spec = MONSTER_TYPES[e.kind] || MONSTER_TYPES.troll;
        return {
            x: e.x,
            y: e.y,
            kind: e.kind,
            r: spec.r,
            hp: spec.hp,
            maxHp: spec.hp,
            pts: spec.pts,
            color: spec.color,
            stroke: spec.stroke,
            horn: spec.horn,
            alive: true
        };
    });
    particles = [];
    popups = [];
    spawnProjectile();
    updateHUD();
}

function spawnProjectile() {
    projectile = {
        x: SLING_X,
        y: SLING_Y,
        vx: 0,
        vy: 0,
        r: 17,
        launched: false,
        active: true
    };
    shotCombo = 0;
    dragPos = { x: SLING_X, y: SLING_Y };
    idleTimer = 0;
}

function updateHUD() {
    lvlVal.textContent = levelIdx + 1;
    scoreVal.textContent = score;
    ammoVal.textContent = `🪨 ×${ammoLeft}`;
}

function spawnBurst(x, y, color, count = 14) {
    for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = 1.5 + Math.random() * 4.5;
        particles.push({
            x, y,
            vx: Math.cos(a) * s,
            vy: Math.sin(a) * s - 1,
            life: 24 + Math.random() * 14,
            color,
            size: 3 + Math.random() * 4
        });
    }
}

function spawnPopup(x, y, text, color = '#ffb703') {
    popups.push({ x, y, text, color, life: 45 });
}

function getCanvasPoint(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
        x: ((clientX - rect.left) / rect.width) * W,
        y: ((clientY - rect.top) / rect.height) * H
    };
}

function startDrag(clientX, clientY) {
    if (!playing || !projectile || projectile.launched || ammoLeft <= 0) return;
    const pt = getCanvasPoint(clientX, clientY);
    if (Math.hypot(pt.x - projectile.x, pt.y - projectile.y) < 62) {
        dragging = true;
    }
}

function moveDrag(clientX, clientY) {
    if (!dragging || !projectile) return;
    const pt = getCanvasPoint(clientX, clientY);
    let dx = pt.x - SLING_X;
    let dy = pt.y - SLING_Y;
    const dist = Math.hypot(dx, dy);
    if (dist > MAX_PULL) {
        dx = (dx / dist) * MAX_PULL;
        dy = (dy / dist) * MAX_PULL;
    }
    dragPos.x = SLING_X + dx;
    dragPos.y = SLING_Y + dy;
    projectile.x = dragPos.x;
    projectile.y = dragPos.y;
}

function endDrag() {
    if (!dragging || !projectile) return;
    dragging = false;
    const dx = SLING_X - dragPos.x;
    const dy = SLING_Y - dragPos.y;
    if (Math.hypot(dx, dy) < 18) {
        projectile.x = SLING_X;
        projectile.y = SLING_Y;
        return;
    }
    projectile.vx = dx * 0.21;
    projectile.vy = dy * 0.21;
    projectile.launched = true;
    ammoLeft--;
    shotsFired++;
    updateHUD();
}

canvas.addEventListener('mousedown', e => startDrag(e.clientX, e.clientY));
window.addEventListener('mousemove', e => moveDrag(e.clientX, e.clientY));
window.addEventListener('mouseup', () => endDrag());

app.addEventListener('touchstart', e => {
    if (!e.touches.length) return;
    startDrag(e.touches[0].clientX, e.touches[0].clientY);
}, { passive: true });

app.addEventListener('touchmove', e => {
    if (playing) e.preventDefault();
    if (!e.touches.length) return;
    moveDrag(e.touches[0].clientX, e.touches[0].clientY);
}, { passive: false });

app.addEventListener('touchend', () => endDrag(), { passive: true });

primaryBtn.addEventListener('click', () => {
    overlay.classList.add('hidden');
    nextBtn.classList.add('hidden');
    primaryBtn.textContent = 'REPLAY';
    playing = true;
    loadLevel(levelIdx);
});

nextBtn.addEventListener('click', () => {
    overlay.classList.add('hidden');
    nextBtn.classList.add('hidden');
    playing = true;
    loadLevel(levelIdx + 1);
});

restartBtn.addEventListener('click', () => {
    overlay.classList.add('hidden');
    playing = true;
    loadLevel(levelIdx);
});

function calcStars(lvl, finalScore) {
    const t = LEVELS[lvl].starThresholds;
    if (finalScore >= t[2]) return 3;
    if (finalScore >= t[1]) return 2;
    return 1;
}

function showOutcome(won) {
    playing = false;
    overlay.classList.remove('hidden');
    if (won) {
        const bonus = ammoLeft * 200;
        score += bonus;
        const stars = calcStars(levelIdx, score);
        saveProgress(levelIdx, score, stars);
        updateHUD();
        const starStr = '⭐'.repeat(stars) + '☆'.repeat(3 - stars);
        overlayTitle.textContent = `VICTORY! ${starStr}`;
        overlaySub.textContent = `Score: ${score} (Stone Bonus: +${bonus}). ${stars === 3 ? 'Flawless Siege!' : 'Aim for combos to hit 3 stars!'}`;
        nextBtn.classList.remove('hidden');
        primaryBtn.textContent = 'REPLAY';
    } else {
        saveProgress(levelIdx, score, 0);
        overlayTitle.textContent = 'OUT OF STONES';
        overlaySub.textContent = `${enemies.filter(e => e.alive).length} monsters left standing. Crush the supports for chain combos!`;
        nextBtn.classList.add('hidden');
        primaryBtn.textContent = 'TRY AGAIN';
    }
}

function damageEnemy(enemy, dmg) {
    if (!enemy.alive || dmg <= 0) return;
    enemy.hp -= dmg;
    shake = Math.max(shake, 8);
    spawnBurst(enemy.x, enemy.y, enemy.color, 12);
    if (enemy.hp <= 0) {
        enemy.alive = false;
        shotCombo++;
        const earned = enemy.pts * (shotCombo > 1 ? Math.min(shotCombo, 4) : 1);
        score += earned;
        spawnBurst(enemy.x, enemy.y, enemy.color, 24);
        spawnPopup(
            enemy.x,
            enemy.y - 18,
            shotCombo > 1 ? `+${earned} (x${Math.min(shotCombo, 4)})` : `+${earned}`,
            shotCombo > 1 ? '#ffb703' : '#72efdd'
        );
        updateHUD();
    }
}

function update() {
    if (shake > 0) shake *= 0.85;

    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.15;
        p.life--;
        if (p.life <= 0) particles.splice(i, 1);
    }

    for (let i = popups.length - 1; i >= 0; i--) {
        const pop = popups[i];
        pop.y -= 1.1;
        pop.life--;
        if (pop.life <= 0) popups.splice(i, 1);
    }

    if (!playing) return;

    if (projectile && projectile.launched && projectile.active) {
        projectile.vy += GRAVITY;
        projectile.x += projectile.vx;
        projectile.y += projectile.vy;

        if (projectile.y + projectile.r > GROUND_Y) {
            projectile.y = GROUND_Y - projectile.r;
            projectile.vy *= -0.42;
            projectile.vx *= 0.72;
            if (Math.abs(projectile.vy) < 1.2) projectile.vy = 0;
        }

        if (
            projectile.x > W + 80 ||
            projectile.x < -80 ||
            (Math.hypot(projectile.vx, projectile.vy) < 0.75 && projectile.y >= GROUND_Y - projectile.r - 2)
        ) {
            idleTimer++;
            if (idleTimer > 32 || projectile.x > W + 80 || projectile.x < -80) {
                projectile.active = false;
            }
        }

        blocks.forEach(b => {
            if (b.fallen) return;
            const halfW = b.w / 2;
            const halfH = b.h / 2;
            if (
                projectile.x + projectile.r > b.x - halfW &&
                projectile.x - projectile.r < b.x + halfW &&
                projectile.y + projectile.r > b.y - halfH &&
                projectile.y - projectile.r < b.y + halfH
            ) {
                const impact = Math.hypot(projectile.vx, projectile.vy);
                b.awake = true;
                b.vx += projectile.vx * 0.5;
                b.vy += projectile.vy * 0.24 - 1.2;
                projectile.vx *= 0.44;
                projectile.vy *= 0.54;
                shake = Math.max(shake, 7);
                if (impact > 4.2) {
                    b.hp--;
                    spawnBurst(b.x, b.y, b.type === 'stone' ? '#adb5bd' : '#a47148', 10);
                    if (b.hp <= 0) {
                        b.fallen = true;
                        score += 100;
                        spawnPopup(b.x, b.y, '+100', '#e0a458');
                        updateHUD();
                    }
                }
            }
        });

        enemies.forEach(e => {
            if (!e.alive) return;
            const d = Math.hypot(projectile.x - e.x, projectile.y - e.y);
            if (d < projectile.r + e.r) {
                const impact = Math.hypot(projectile.vx, projectile.vy);
                projectile.vx *= 0.55;
                projectile.vy *= 0.55;
                damageEnemy(e, impact > 6.5 ? 2 : 1);
            }
        });
    }

    blocks.forEach(b => {
        if (b.fallen || !b.awake) return;
        b.vy += GRAVITY * 0.45;
        b.x += b.vx;
        b.y += b.vy;
        b.vx *= 0.88;
        if (b.y + b.h / 2 > GROUND_Y) {
            b.y = GROUND_Y - b.h / 2;
            b.vy = 0;
            if (Math.abs(b.vx) < 0.15) {
                b.vx = 0;
                b.awake = false;
            }
        }
        enemies.forEach(e => {
            if (!e.alive) return;
            const speed = Math.hypot(b.vx, b.vy);
            if (speed > 3.2 && Math.abs(b.x - e.x) < b.w / 2 + e.r && Math.abs(b.y - e.y) < b.h / 2 + e.r) {
                b.vx *= 0.45;
                damageEnemy(e, speed > 6.2 ? 2 : 1);
            }
        });
    });

    const aliveCount = enemies.filter(e => e.alive).length;
    const shotSettled = !projectile || !projectile.active;

    if (shotsFired > 0 && aliveCount === 0 && shotSettled) {
        showOutcome(true);
        return;
    }

    if (shotSettled) {
        if (ammoLeft > 0) {
            spawnProjectile();
        } else if (aliveCount > 0) {
            showOutcome(false);
        }
    }
}

function drawBackground() {
    const sky = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
    sky.addColorStop(0, '#0b132b');
    sky.addColorStop(0.6, '#1c2541');
    sky.addColorStop(1, '#3a506b');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = 'rgba(114, 239, 221, 0.14)';
    ctx.beginPath();
    ctx.moveTo(0, 120);
    ctx.quadraticCurveTo(260, 40, 520, 130);
    ctx.quadraticCurveTo(730, 190, 900, 90);
    ctx.lineTo(900, 0);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#25324a';
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y);
    ctx.lineTo(140, 290);
    ctx.lineTo(290, GROUND_Y);
    ctx.lineTo(460, 260);
    ctx.lineTo(660, GROUND_Y);
    ctx.lineTo(810, 295);
    ctx.lineTo(W, GROUND_Y);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#e6f2ff';
    ctx.fillRect(0, GROUND_Y, W, 14);
    ctx.fillStyle = '#2f3e46';
    ctx.fillRect(0, GROUND_Y + 14, W, H - GROUND_Y);
}

function drawSlingAndProjectile() {
    ctx.fillStyle = '#5c3d2e';
    ctx.fillRect(SLING_X - 8, SLING_Y, 16, GROUND_Y - SLING_Y);
    ctx.fillRect(SLING_X - 24, SLING_Y - 12, 12, 42);
    ctx.fillRect(SLING_X + 12, SLING_Y - 12, 12, 42);

    if (projectile && !projectile.launched) {
        ctx.strokeStyle = '#e0a458';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(SLING_X - 18, SLING_Y);
        ctx.lineTo(projectile.x, projectile.y);
        ctx.lineTo(SLING_X + 18, SLING_Y);
        ctx.stroke();

        if (dragging) {
            const vx = (SLING_X - dragPos.x) * 0.21;
            const vy = (SLING_Y - dragPos.y) * 0.21;
            ctx.fillStyle = 'rgba(255, 183, 3, 0.85)';
            for (let t = 4; t <= 28; t += 4) {
                const px = SLING_X + vx * t;
                const py = SLING_Y + vy * t + 0.5 * GRAVITY * t * t;
                ctx.beginPath();
                ctx.arc(px, py, 3.5, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }

    if (projectile && projectile.active) {
        ctx.fillStyle = '#6c757d';
        ctx.beginPath();
        ctx.arc(projectile.x, projectile.y, projectile.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffb703';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.fillStyle = '#ced4da';
        ctx.beginPath();
        ctx.arc(projectile.x - 5, projectile.y - 5, 5, 0, Math.PI * 2);
        ctx.fill();
    }
}

function drawFortress() {
    blocks.forEach(b => {
        if (b.fallen) return;
        ctx.fillStyle = b.type === 'stone' ? '#7f8c8d' : '#8d5524';
        ctx.fillRect(b.x - b.w / 2, b.y - b.h / 2, b.w, b.h);
        ctx.strokeStyle = b.type === 'stone' ? '#dfe6e9' : '#d4a373';
        ctx.lineWidth = 2;
        ctx.strokeRect(b.x - b.w / 2, b.y - b.h / 2, b.w, b.h);
    });

    enemies.forEach(e => {
        if (!e.alive) return;
        ctx.fillStyle = e.color;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = e.stroke;
        ctx.lineWidth = e.kind === 'draugr' ? 3 : 2;
        ctx.stroke();

        ctx.fillStyle = e.horn;
        ctx.beginPath();
        ctx.moveTo(e.x - e.r * 0.65, e.y - e.r * 0.55);
        ctx.lineTo(e.x - e.r * 1.05, e.y - e.r * 1.25);
        ctx.lineTo(e.x - e.r * 0.25, e.y - e.r * 0.8);
        ctx.moveTo(e.x + e.r * 0.65, e.y - e.r * 0.55);
        ctx.lineTo(e.x + e.r * 1.05, e.y - e.r * 1.25);
        ctx.lineTo(e.x + e.r * 0.25, e.y - e.r * 0.8);
        ctx.fill();

        ctx.fillStyle = '#0d1b2a';
        ctx.beginPath();
        ctx.arc(e.x - e.r * 0.26, e.y - e.r * 0.14, Math.max(2, e.r * 0.14), 0, Math.PI * 2);
        ctx.arc(e.x + e.r * 0.26, e.y - e.r * 0.14, Math.max(2, e.r * 0.14), 0, Math.PI * 2);
        ctx.fill();

        if (e.hp < e.maxHp) {
            const bw = e.r * 1.8;
            ctx.fillStyle = 'rgba(0,0,0,0.6)';
            ctx.fillRect(e.x - bw / 2, e.y - e.r - 12, bw, 5);
            ctx.fillStyle = '#ffb703';
            ctx.fillRect(e.x - bw / 2, e.y - e.r - 12, bw * (e.hp / e.maxHp), 5);
        }
    });
}

function drawParticlesAndPopups() {
    particles.forEach(p => {
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.life / 35);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
    });
    ctx.globalAlpha = 1;

    ctx.font = 'bold 16px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    popups.forEach(pop => {
        ctx.globalAlpha = Math.max(0, pop.life / 45);
        ctx.fillStyle = pop.color;
        ctx.fillText(pop.text, pop.x, pop.y);
    });
    ctx.globalAlpha = 1;
}

function loop() {
    ctx.save();
    if (shake > 0.5) {
        ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
    }
    drawBackground();
    drawSlingAndProjectile();
    drawFortress();
    drawParticlesAndPopups();
    ctx.restore();
    update();
    requestAnimationFrame(loop);
}

const params = new URLSearchParams(window.location.search);
const startLevel = Math.max(0, Math.min(LEVELS.length - 1, parseInt(params.get('level') || '0', 10) || 0));
playing = true;
loadLevel(startLevel);
loop();