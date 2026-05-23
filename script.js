/**
 * Birthday Invitation Application
 * Modern ES6 Class-Based Architecture
 * Fully modular, self-contained, optimized for performance and mobile devices.
 */

// ==========================================
// 1. PROCEDURAL AUDIO & SYNTH ENGINE
// ==========================================
class AudioEngine {
    constructor() {
        this.ctx = null;
        this.isPlaying = false;
        
        // Happy Birthday in C Major/G Major notes and durations
        this.notes = [
            { note: "G4", dur: 0.5 }, { note: "G4", dur: 0.5 }, { note: "A4", dur: 1.0 }, { note: "G4", dur: 1.0 }, { note: "C5", dur: 1.0 }, { note: "B4", dur: 2.0 },
            { note: "G4", dur: 0.5 }, { note: "G4", dur: 0.5 }, { note: "A4", dur: 1.0 }, { note: "G4", dur: 1.0 }, { note: "D5", dur: 1.0 }, { note: "C5", dur: 2.0 },
            { note: "G4", dur: 0.5 }, { note: "G4", dur: 0.5 }, { note: "G5", dur: 1.0 }, { note: "E5", dur: 1.0 }, { note: "C5", dur: 1.0 }, { note: "B4", dur: 1.0 }, { note: "A4", dur: 2.0 },
            { note: "F5", dur: 0.5 }, { note: "F5", dur: 0.5 }, { note: "E5", dur: 1.0 }, { note: "C5", dur: 1.0 }, { note: "D5", dur: 1.0 }, { note: "C5", dur: 2.0 }
        ];

        this.frequencies = {
            "G4": 392.00, "A4": 440.00, "B4": 493.88, "C5": 523.25,
            "D5": 587.33, "E5": 659.25, "F5": 698.46, "G5": 783.99
        };

        this.currentIndex = 0;
        this.timeoutId = null;
        
        // DOM Sync Elements
        this.btn = document.getElementById("musicBtn");
        this.iconOn = document.querySelector(".icon-music-on");
        this.iconOff = document.querySelector(".icon-music-off");
        this.controller = document.getElementById("musicController");

        this.initEventListeners();
    }

    init() {
        if (this.ctx) return;
        try {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
            
            // Reverb Delay Routing
            this.delay = this.ctx.createDelay(1.0);
            this.delayFeedback = this.ctx.createGain();
            this.delay.delayTime.value = 0.38;
            this.delayFeedback.gain.value = 0.45;
            
            this.delay.connect(this.delayFeedback);
            this.delayFeedback.connect(this.delay);
            
            this.masterVolume = this.ctx.createGain();
            this.masterVolume.gain.value = 0.15; // Soft music box
            
            this.masterVolume.connect(this.ctx.destination);
            this.delay.connect(this.masterVolume);
        } catch (e) {
            console.warn("AudioContext is not supported in this browser.", e);
        }
    }

    initEventListeners() {
        if (this.btn) {
            this.btn.addEventListener("pointerdown", (e) => {
                e.preventDefault();
                if (this.isPlaying) {
                    this.stop();
                } else {
                    this.start();
                }
            });
        }
    }

    triggerTineTone(freq, duration) {
        if (!this.ctx) return;
        const now = this.ctx.currentTime;

        // Music Box Tine - Triangle wave
        const osc = this.ctx.createOscillator();
        const oscGain = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now);

        // Overtone strike - Sine wave
        const strike = this.ctx.createOscillator();
        const strikeGain = this.ctx.createGain();
        strike.type = "sine";
        strike.frequency.setValueAtTime(freq * 3.01, now);

        // Envelope config
        oscGain.gain.setValueAtTime(0, now);
        oscGain.gain.linearRampToValueAtTime(0.35, now + 0.008); 
        oscGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        strikeGain.gain.setValueAtTime(0, now);
        strikeGain.gain.linearRampToValueAtTime(0.18, now + 0.002);
        strikeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

        // Audio node bindings
        osc.connect(oscGain);
        strike.connect(strikeGain);
        oscGain.connect(this.masterVolume);
        oscGain.connect(this.delay);
        strikeGain.connect(this.masterVolume);
        strikeGain.connect(this.delay);

        osc.start(now);
        strike.start(now);
        osc.stop(now + duration + 0.2);
        strike.stop(now + 0.2);
    }

    playFrequency(freq) {
        this.init();
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
        this.triggerTineTone(freq, 0.8);
    }

    playPopSound() {
        this.init();
        if (!this.ctx) return;
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.type = "sine";
        osc.frequency.setValueAtTime(750, now);
        osc.frequency.exponentialRampToValueAtTime(120, now + 0.07);
        
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.15, now + 0.002);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
        
        osc.connect(gain);
        gain.connect(this.masterVolume);
        
        osc.start(now);
        osc.stop(now + 0.08);
    }

    playWarningSound() {
        this.init();
        if (!this.ctx) return;
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.type = "sine";
        osc.frequency.setValueAtTime(180, now);
        osc.frequency.setValueAtTime(130, now + 0.12);
        
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.2, now + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
        
        osc.connect(gain);
        gain.connect(this.masterVolume);
        
        osc.start(now);
        osc.stop(now + 0.3);
    }

    playUnlockSound() {
        this.init();
        if (!this.ctx) return;
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        osc.frequency.setValueAtTime(783.99, now + 0.16);
        
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.25, now + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
        
        osc.connect(gain);
        gain.connect(this.masterVolume);
        
        osc.start(now);
        osc.stop(now + 0.42);
    }

    playNextNote() {
        if (!this.isPlaying) return;

        const item = this.notes[this.currentIndex];
        const freq = this.frequencies[item.note];
        const playDuration = item.dur * 0.7;
        
        this.triggerTineTone(freq, playDuration);

        this.currentIndex = (this.currentIndex + 1) % this.notes.length;

        this.timeoutId = setTimeout(() => {
            this.playNextNote();
        }, item.dur * 750);
    }

    start() {
        this.init();
        if (!this.ctx) return;
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
        this.isPlaying = true;
        this.currentIndex = 0;
        this.playNextNote();
        
        this.iconOn?.classList.remove("hidden");
        this.iconOff?.classList.add("hidden");
    }

    stop() {
        this.isPlaying = false;
        if (this.timeoutId) {
            clearTimeout(this.timeoutId);
        }
        this.iconOn?.classList.add("hidden");
        this.iconOff?.classList.remove("hidden");
    }

    showController() {
        this.controller?.classList.remove("hidden");
    }
}

// ==========================================
// 2. CANVAS FLOATING HEARTS & TRAILS
// ==========================================
class HeartParticle {
    constructor(width, height, x = null, y = null, scale = null, dynamic = false) {
        this.width = width;
        this.height = height;
        this.x = x || Math.random() * width;
        this.y = y || height + 20;
        this.scale = scale || (0.4 + Math.random() * 0.8);
        this.speedY = dynamic ? -(1 + Math.random() * 3) : -(0.3 + Math.random() * 0.9);
        this.sway = 0;
        this.swaySpeed = 0.02 + Math.random() * 0.03;
        this.swayAmplitude = 1 + Math.random() * 2;
        this.alpha = 0;
        this.targetAlpha = 0.3 + Math.random() * 0.45;
        this.fadeSpeed = 0.005 + Math.random() * 0.01;
    }

    update() {
        this.y += this.speedY;
        this.sway += this.swaySpeed;
        this.x += Math.sin(this.sway) * this.swayAmplitude * 0.4;
        
        if (this.alpha < this.targetAlpha) {
            this.alpha += this.fadeSpeed;
        }
        return this.y > -30;
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.scale(this.scale, this.scale);
        ctx.beginPath();
        
        ctx.moveTo(0, -10);
        ctx.bezierCurveTo(8, -20, 18, -12, 0, 15);
        ctx.bezierCurveTo(-18, -12, -8, -20, 0, -10);
        
        ctx.fillStyle = `rgba(255, 117, 151, ${this.alpha})`;
        ctx.shadowColor = 'rgba(255, 117, 151, 0.3)';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();
    }
}

class SparkleParticle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = 2 + Math.random() * 4;
        this.color = Math.random() > 0.5 ? '#ff7597' : '#ffd700'; // pink or gold
        this.speedX = (Math.random() - 0.5) * 1.5;
        this.speedY = 0.5 + Math.random() * 1.5;
        this.alpha = 1.0;
        this.fadeSpeed = 0.015 + Math.random() * 0.02;
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.alpha -= this.fadeSpeed;
        return this.alpha > 0;
    }
    
    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.globalAlpha = this.alpha;
        
        ctx.beginPath();
        ctx.moveTo(0, -this.size);
        ctx.lineTo(0, this.size);
        ctx.moveTo(-this.size, 0);
        ctx.lineTo(this.size, 0);
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.restore();
    }
}

class CanvasHearts {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        this.particles = [];
        this.sparkles = [];
        this.active = true;

        this.resize();
        this.init();
        this.initEvents();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    init() {
        // Populate ambient hearts
        for (let i = 0; i < 35; i++) {
            const h = new HeartParticle(this.canvas.width, this.canvas.height, null, Math.random() * this.canvas.height);
            h.alpha = h.targetAlpha;
            this.particles.push(h);
        }
    }

    initEvents() {
        window.addEventListener("resize", () => this.resize());

        window.addEventListener("dblclick", (e) => {
            for (let i = 0; i < 12; i++) {
                const size = 0.5 + Math.random() * 0.7;
                const h = new HeartParticle(this.canvas.width, this.canvas.height, e.clientX + (Math.random() - 0.5) * 40, e.clientY + (Math.random() - 0.5) * 40, size, true);
                h.targetAlpha = 0.8;
                this.particles.push(h);
            }
        });

        window.addEventListener("mousemove", (e) => {
            if (Math.random() < 0.35) {
                this.sparkles.push(new SparkleParticle(e.clientX, e.clientY));
            }
        });

        window.addEventListener("touchmove", (e) => {
            if (Math.random() < 0.35 && e.touches.length > 0) {
                this.sparkles.push(new SparkleParticle(e.touches[0].clientX, e.touches[0].clientY));
            }
        });
    }

    animate() {
        if (!this.active) return;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Ambient spawning
        if (Math.random() < 0.03 && this.particles.length < 50) {
            this.particles.push(new HeartParticle(this.canvas.width, this.canvas.height));
        }

        // Filter and update hearts
        this.particles = this.particles.filter(heart => {
            const running = heart.update();
            if (running) heart.draw(this.ctx);
            return running;
        });

        // Filter and update sparkles
        this.sparkles = this.sparkles.filter(sparkle => {
            const running = sparkle.update();
            if (running) sparkle.draw(this.ctx);
            return running;
        });

        requestAnimationFrame(() => this.animate());
    }
}

// ==========================================
// 3. CANVAS CONFETTI CELEBRATION PHYSICS
// ==========================================
class ConfettiParticle {
    constructor(canvasWidth, canvasHeight, x, y) {
        this.canvasHeight = canvasHeight;
        this.x = x;
        this.y = y;
        this.size = 6 + Math.random() * 8;
        this.color = this.getRandomColor();
        this.speedX = (Math.random() - 0.5) * 15;
        this.speedY = - (10 + Math.random() * 15);
        this.gravity = 0.35 + Math.random() * 0.15;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = (Math.random() - 0.5) * 10;
        this.shape = Math.random() > 0.4 ? 'circle' : 'rect';
    }

    getRandomColor() {
        const colors = ['#ff7597', '#ffd700', '#fff5fa', '#ffb3c6', '#b5179e', '#7209b7'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.speedY += this.gravity;
        this.rotation += this.rotationSpeed;
        this.speedX *= 0.98; // Air drag
        return this.y < this.canvasHeight + 20;
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation * Math.PI / 180);
        ctx.fillStyle = this.color;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 4;
        
        if (this.shape === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        }
        ctx.restore();
    }
}

class CanvasConfetti {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        this.particles = [];
        this.active = true;
        this.resize();
        window.addEventListener("resize", () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    trigger(count, x, y) {
        for (let i = 0; i < count; i++) {
            this.particles.push(new ConfettiParticle(this.canvas.width, this.canvas.height, x, y));
        }
    }

    animate() {
        if (!this.active) return;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles = this.particles.filter(p => {
            const running = p.update();
            if (running) p.draw(this.ctx);
            return running;
        });

        requestAnimationFrame(() => this.animate());
    }
}

// ==========================================
// 4. LIVE BIRTHDAY COUNTDOWN CLOCK
// ==========================================
class CountdownClock {
    constructor(targetDate, onFinishedCallback) {
        this.targetTime = targetDate instanceof Date ? targetDate.getTime() : new Date(targetDate).getTime();
        this.onFinished = onFinishedCallback;
        this.birthdayCelebrated = false;

        this.daysEl = document.getElementById("days");
        this.hoursEl = document.getElementById("hours");
        this.minutesEl = document.getElementById("minutes");
        this.secondsEl = document.getElementById("seconds");
        this.msgEl = document.getElementById("countdownMessage");
        this.clockEl = document.getElementById("countdownClock");

        this.start();
    }

    update() {
        const now = new Date().getTime();
        const distance = this.targetTime - now;

        if (distance < 0) {
            if (this.daysEl) this.daysEl.innerText = "00";
            if (this.hoursEl) this.hoursEl.innerText = "00";
            if (this.minutesEl) this.minutesEl.innerText = "00";
            if (this.secondsEl) this.secondsEl.innerText = "00";

            this.clockEl?.classList.add("hidden");
            this.msgEl?.classList.remove("hidden");

            if (!this.birthdayCelebrated) {
                this.birthdayCelebrated = true;
                this.onFinished();
            }
        } else {
            const d = Math.floor(distance / (1000 * 60 * 60 * 24));
            const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const s = Math.floor((distance % (1000 * 60)) / 1000);

            if (this.daysEl) this.daysEl.innerText = d.toString().padStart(2, '0');
            if (this.hoursEl) this.hoursEl.innerText = h.toString().padStart(2, '0');
            if (this.minutesEl) this.minutesEl.innerText = m.toString().padStart(2, '0');
            if (this.secondsEl) this.secondsEl.innerText = s.toString().padStart(2, '0');
        }
    }

    start() {
        this.update();
        this.intervalId = setInterval(() => this.update(), 1000);
    }
}

// ==========================================
// 5. TYPEWRITER EFFECT & VOICE NARRATION
// ==========================================
class LoveLetter {
    constructor() {
        this.textEl = document.querySelector(".love-text");
        this.narrateBtn = document.getElementById("narrateBtn");
        
        if (this.textEl) {
            this.originalMessage = this.textEl.innerText;
            this.textEl.innerHTML = ""; // Clear on startup
        }
        
        this.typewriterStarted = false;
        this.initNarrator();
    }

    reset() {
        this.typewriterStarted = false;
        if (this.textEl) {
            this.textEl.innerHTML = "";
        }
    }

    startTyping() {
        if (this.typewriterStarted || !this.textEl) return;
        this.typewriterStarted = true;
        
        let index = 0;
        this.textEl.innerHTML = "";
        
        const type = () => {
            if (index < this.originalMessage.length) {
                const char = this.originalMessage.charAt(index);
                if (char === "\n") {
                    this.textEl.innerHTML += "<br>";
                } else {
                    this.textEl.innerHTML += char;
                }
                index++;
                setTimeout(type, 15 + Math.random() * 20);
            }
        };
        type();
    }

    initNarrator() {
        if (!this.narrateBtn) return;
        
        this.narrateBtn.addEventListener("pointerdown", (e) => {
            e.preventDefault();
            if (window.speechSynthesis.speaking) {
                window.speechSynthesis.cancel();
                this.narrateBtn.classList.remove("speaking");
                return;
            }
            
            const utterance = new SpeechSynthesisUtterance(this.originalMessage);
            const voices = window.speechSynthesis.getVoices();
            
            // Realism voice ranking engine
            const rateVoice = (v) => {
                let score = 0;
                const name = v.name.toLowerCase();
                if (name.includes("natural")) score += 150;
                if (name.includes("neural")) score += 150;
                if (name.includes("google")) score += 80;
                if (name.includes("premium")) score += 60;
                if (name.includes("aria")) score += 55;
                if (name.includes("zira")) score += 40;
                if (name.includes("en-us")) score += 20;
                if (name.includes("en-gb")) score += 15;
                if (v.lang.startsWith("en")) score += 10;
                return score;
            };

            const sortedVoices = [...voices].sort((a, b) => rateVoice(b) - rateVoice(a));
            const voice = sortedVoices[0];
            
            if (voice) utterance.voice = voice;
            utterance.pitch = 1.15;
            utterance.rate = 0.88;
            
            this.narrateBtn.classList.add("speaking");
            
            utterance.onend = () => this.narrateBtn.classList.remove("speaking");
            utterance.onerror = () => this.narrateBtn.classList.remove("speaking");
            
            window.speechSynthesis.speak(utterance);
        });

        // Cancel voice synthesis if page unloads
        window.addEventListener("beforeunload", () => {
            window.speechSynthesis.cancel();
        });
    }

    cancelNarration() {
        window.speechSynthesis.cancel();
        this.narrateBtn?.classList.remove("speaking");
    }
}

// ==========================================
// 6. POP WISH BALLOONS STAGE
// ==========================================
class BalloonStage {
    constructor(container, audio, confetti) {
        this.stage = container;
        this.audio = audio;
        this.confetti = confetti;
        this.active = false;
        
        this.wishes = [
            "Happy 22nd Birthday, Indumathi! 🎂",
            "I Love You to the Moon and Back! 🌙",
            "My Cute Little Princess! 👑",
            "You are My Whole World! 🌍",
            "My Favorite Height Difference! 💑",
            "Thank you for being you! ✨",
            "So tiny and cute, yet so loved! 🥰",
            "You hold the key to my heart! 🔑",
            "Wishing you endless smiles! 😊",
            "Forever and always, my love! 💞"
        ];

        this.colors = [
            "rgba(255, 117, 151, 0.75)", // rose
            "rgba(229, 193, 88, 0.75)",  // gold
            "rgba(181, 23, 158, 0.75)",  // magenta
            "rgba(114, 9, 183, 0.75)",   // violet
            "rgba(76, 201, 240, 0.75)"   // cyan
        ];
    }

    spawnBalloon(delay = 0) {
        setTimeout(() => {
            if (!this.stage || !this.active) return;
            
            const balloon = document.createElement("div");
            balloon.className = "balloon";
            
            const color = this.colors[Math.floor(Math.random() * this.colors.length)];
            balloon.style.backgroundColor = color;
            balloon.style.left = `${10 + Math.random() * 75}%`;
            
            const duration = 4.5 + Math.random() * 3.5;
            balloon.style.animationDuration = `${duration}s`;
            
            let popped = false;
            const popHandler = (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                if (popped) return;
                popped = true;
                
                this.audio.playPopSound();
                
                const rect = balloon.getBoundingClientRect();
                const stageRect = this.stage.getBoundingClientRect();
                const popX = rect.left - stageRect.left + rect.width / 2;
                const popY = rect.top - stageRect.top + rect.height / 2;
                
                // Spawn sparks inside parent canvas coordinates
                this.confetti.trigger(25, rect.left + rect.width / 2, rect.top + rect.height / 2);
                
                // Spawn pop message
                const msg = document.createElement("div");
                msg.className = "pop-message";
                msg.innerText = this.wishes[Math.floor(Math.random() * this.wishes.length)];
                msg.style.left = `${popX}px`;
                msg.style.top = `${popY}px`;
                this.stage.appendChild(msg);
                
                setTimeout(() => msg.remove(), 1400);
                balloon.remove();
                
                // Spawn next
                if (this.active) {
                    this.spawnBalloon(1200);
                }
            };

            balloon.addEventListener("pointerdown", popHandler);
            this.stage.appendChild(balloon);
            
            // Clean up offstage elements
            setTimeout(() => {
                if (balloon.parentNode) {
                    balloon.remove();
                    if (this.active) {
                        this.spawnBalloon(300);
                    }
                }
            }, duration * 1000);
        }, delay);
    }

    init() {
        if (!this.stage) return;
        this.active = true;
        this.stage.innerHTML = "";
        for (let i = 0; i < 4; i++) {
            this.spawnBalloon(i * 1200);
        }
    }

    stop() {
        this.active = false;
        if (this.stage) {
            this.stage.innerHTML = "";
        }
    }
}

// ==========================================
// 7. 3D MEMORY CUBE DRAG ROTATIONS
// ==========================================
class MemoryCube {
    constructor() {
        this.cube = document.getElementById("memoryCube");
        this.btnPrev = document.getElementById("cubePrev");
        this.btnNext = document.getElementById("cubeNext");
        this.btnReset = document.getElementById("cubeReset");

        this.rotateX = -15;
        this.rotateY = 45;
        this.isDragging = false;
        this.previousMouseX = 0;
        this.previousMouseY = 0;

        this.init();
        this.initEvents();
    }

    init() {
        this.updateTransform();
    }

    updateTransform() {
        if (this.cube) {
            this.cube.style.transform = `rotateX(${this.rotateX}deg) rotateY(${this.rotateY}deg)`;
        }
    }

    initEvents() {
        if (this.btnPrev) {
            this.btnPrev.addEventListener("pointerdown", (e) => {
                e.preventDefault();
                this.rotateY -= 90;
                this.updateTransform();
            });
        }

        if (this.btnNext) {
            this.btnNext.addEventListener("pointerdown", (e) => {
                e.preventDefault();
                this.rotateY += 90;
                this.updateTransform();
            });
        }

        if (this.btnReset) {
            this.btnReset.addEventListener("pointerdown", (e) => {
                e.preventDefault();
                this.rotateX = -15;
                this.rotateY = 45;
                this.updateTransform();
            });
        }

        if (this.cube) {
            const startDrag = (clientX, clientY) => {
                this.isDragging = true;
                this.previousMouseX = clientX;
                this.previousMouseY = clientY;
            };

            const moveDrag = (clientX, clientY) => {
                if (!this.isDragging) return;
                const deltaX = clientX - this.previousMouseX;
                const deltaY = clientY - this.previousMouseY;
                
                this.rotateY += deltaX * 0.4;
                this.rotateX -= deltaY * 0.4;
                this.rotateX = Math.max(-60, Math.min(60, this.rotateX));
                
                this.updateTransform();
                
                this.previousMouseX = clientX;
                this.previousMouseY = clientY;
            };

            // Desktop events
            this.cube.parentNode.addEventListener("mousedown", (e) => startDrag(e.clientX, e.clientY));
            window.addEventListener("mousemove", (e) => moveDrag(e.clientX, e.clientY));
            window.addEventListener("mouseup", () => { this.isDragging = false; });

            // Mobile events with scroll prevention
            this.cube.parentNode.addEventListener("touchstart", (e) => {
                e.preventDefault();
                if (e.touches.length > 0) {
                    startDrag(e.touches[0].clientX, e.touches[0].clientY);
                }
            }, { passive: false });

            window.addEventListener("touchmove", (e) => {
                if (this.isDragging && e.touches.length > 0) {
                    e.preventDefault();
                    moveDrag(e.touches[0].clientX, e.touches[0].clientY);
                }
            }, { passive: false });

            window.addEventListener("touchend", () => { this.isDragging = false; });
        }
    }
}

// ==========================================
// 8. 3D TILT PARALLAX CARDS
// ==========================================
class TiltParallax {
    constructor() {
        this.cards = document.querySelectorAll(".interactive-card:not(.cube-card)");
        this.init();
    }

    init() {
        this.cards.forEach(card => {
            card.addEventListener("mousemove", (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rX = ((centerY - y) / centerY) * 8; 
                const rY = ((x - centerX) / centerX) * 8;
                
                card.style.transform = `perspective(1000px) rotateX(${rX}deg) rotateY(${rY}deg) scale3d(1.01, 1.01, 1.01)`;
            });
            
            card.addEventListener("mouseleave", () => {
                card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)";
                card.style.transition = "transform 0.4s ease";
            });
            
            card.addEventListener("mouseenter", () => {
                card.style.transition = "none";
            });
        });
    }
}

// ==========================================
// 9. CORE APPLICATION CONTROLLER
// ==========================================
class App {
    constructor() {
        // Initialize Core Canvas Elements
        this.heartCanvas = document.getElementById("heartCanvas");
        this.confettiCanvas = document.getElementById("confettiCanvas");

        this.audio = new AudioEngine();
        this.hearts = new CanvasHearts(this.heartCanvas);
        this.confetti = new CanvasConfetti(this.confettiCanvas);
        this.letter = new LoveLetter();
        this.balloons = new BalloonStage(document.getElementById("balloonStage"), this.audio, this.confetti);
        this.cube = new MemoryCube();
        this.tilt = new TiltParallax();

        // Countdown: May 24, 2026
        this.countdown = new CountdownClock(new Date(2026, 4, 24, 0, 0, 0), () => this.birthdayTrigger());

        // Lock bypass for testing
        this.bypassed = false;
        this.bypassCount = 0;
        this.envelopeOpened = false;

        this.envelopeWrapper = document.querySelector(".envelope-wrapper");
        this.envelopeSection = document.getElementById("envelopeSection");
        this.invitationSection = document.getElementById("invitationSection");
        this.closeInvitationBtn = document.getElementById("closeInvitation");

        this.isCakeBlown = false;

        this.init();
    }

    init() {
        // Kickstart Loops
        this.hearts.animate();
        this.confetti.animate();

        // Lock check
        const isLocked = this.countdown.targetTime - new Date().getTime() > 0;
        const waxSeal = document.getElementById("waxSeal");
        const instr = document.getElementById("instructionText");
        if (isLocked) {
            waxSeal?.classList.add("locked");
            if (instr) instr.innerText = "This letter will unlock on May 24th, 2026! ⏰❤️";
        } else {
            if (instr) instr.innerText = "The countdown is complete! Click the seal to open... 💖";
        }

        this.initEnvelopeEvents();
        this.initCakeEvents();
        this.initDeckEvents();
        this.initPianoEvents();
    }

    initEnvelopeEvents() {
        const waxSeal = document.getElementById("waxSeal");
        
        // Developer Override bypass - 5 clicks on instruction text
        const instrText = document.getElementById("instructionText");
        instrText?.addEventListener("pointerdown", (e) => {
            e.preventDefault();
            this.bypassCount++;
            if (this.bypassCount >= 5 && !this.bypassed) {
                this.bypassed = true;
                
                const seal = document.getElementById("waxSeal");
                const instr = document.getElementById("instructionText");
                seal?.classList.remove("locked");
                if (instr) instr.innerText = "Override Active! Click the seal to open... 😉💖";
                
                this.audio.playUnlockSound();
                this.confetti.trigger(30, window.innerWidth / 2, window.innerHeight / 2);
            }
        });

        if (waxSeal && this.envelopeWrapper) {
            waxSeal.addEventListener("pointerdown", (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                if (this.envelopeOpened) return; // Prevent double trigger bugs
                
                const isLocked = this.countdown.targetTime - new Date().getTime() > 0;
                
                if (isLocked && !this.bypassed) {
                    // Shakes envelope
                    this.envelopeWrapper.classList.add("shake-anim");
                    setTimeout(() => {
                        this.envelopeWrapper.classList.remove("shake-anim");
                    }, 500);

                    // Alert banner
                    const alert = document.getElementById("lockAlert");
                    alert?.classList.add("show");
                    setTimeout(() => alert?.classList.remove("show"), 2200);

                    // Warning Beeps
                    this.audio.playWarningSound();
                    return;
                }

                // Unlock/Init audio context directly on user gesture to bypass browser autoplay blocks
                this.audio.init();
                if (this.audio.ctx && this.audio.ctx.state === 'suspended') {
                    this.audio.ctx.resume();
                }

                this.envelopeOpened = true; // Lock opening state
                this.envelopeWrapper.classList.add("open");
                
                // Open visual sequence
                setTimeout(() => {
                    this.audio.start();
                    this.audio.showController();
                    
                    this.envelopeSection?.classList.add("hidden");
                    this.invitationSection?.classList.remove("hidden");
                    this.invitationSection?.classList.add("fade-in");
                    
                    // Entrance burst
                    this.confetti.trigger(50, window.innerWidth / 2, window.innerHeight / 2);
                    
                    // Trigger letter typing and balloon spawns
                    this.letter.startTyping();
                    this.balloons.init();
                }, 1500);
            });
        }

        if (this.closeInvitationBtn) {
            this.closeInvitationBtn.addEventListener("pointerdown", (e) => {
                e.preventDefault();
                this.invitationSection?.classList.remove("fade-in");
                this.invitationSection?.classList.add("hidden");
                this.envelopeSection?.classList.remove("hidden");
                this.envelopeWrapper?.classList.remove("open");
                this.envelopeOpened = false; // Reset lock state
                
                // Stop audio narration and chimes
                this.audio.stop();
                this.letter.cancelNarration();
                this.letter.reset();
                this.resetCake();
                this.balloons.stop();
            });
        }
    }

    initCakeEvents() {
        const cakeSvg = document.getElementById("cakeSvg");
        const blowBtn = document.getElementById("blowBtn");
        const flames = document.querySelectorAll(".flame");

        const blowOut = () => {
            if (this.isCakeBlown) return;
            this.isCakeBlown = true;

            flames.forEach((flame, index) => {
                setTimeout(() => {
                    flame.classList.add("extinguished");
                }, index * 180);
            });

            setTimeout(() => {
                const rect = cakeSvg.getBoundingClientRect();
                const cx = rect.left + rect.width / 2;
                const cy = rect.top + rect.height / 3;
                
                this.confetti.trigger(120, cx, cy);
                this.confetti.trigger(60, 50, window.innerHeight - 50);
                this.confetti.trigger(60, window.innerWidth - 50, window.innerHeight - 50);

                if (blowBtn) {
                    blowBtn.innerText = "Wish Sent with Love! ❤️";
                    blowBtn.classList.add("disabled");
                    blowBtn.disabled = true;
                }
            }, 500);
        };

        cakeSvg?.addEventListener("pointerdown", (e) => {
            e.preventDefault();
            blowOut();
        });
        
        blowBtn?.addEventListener("pointerdown", (e) => {
            e.preventDefault();
            blowOut();
        });
    }

    resetCake() {
        this.isCakeBlown = false;
        const blowBtn = document.getElementById("blowBtn");
        const flames = document.querySelectorAll(".flame");
        
        flames.forEach(flame => {
            flame.classList.remove("extinguished");
        });
        
        if (blowBtn) {
            blowBtn.innerText = "Make a Wish!";
            blowBtn.classList.remove("disabled");
            blowBtn.disabled = false;
        }
    }

    initDeckEvents() {
        const prev = document.getElementById("prevCardBtn");
        const next = document.getElementById("nextCardBtn");
        const cards = document.querySelectorAll(".deck-card");
        const page = document.getElementById("deckPageIndicator");
        let idx = 0;

        const updateDeck = () => {
            cards.forEach((card, i) => {
                card.classList.remove("active");
                if (i === idx) card.classList.add("active");
            });
            if (page) page.innerText = `${idx + 1} / ${cards.length}`;
        };

        prev?.addEventListener("pointerdown", (e) => {
            e.preventDefault();
            idx = (idx - 1 + cards.length) % cards.length;
            updateDeck();
        });

        next?.addEventListener("pointerdown", (e) => {
            e.preventDefault();
            idx = (idx + 1) % cards.length;
            updateDeck();
        });

        updateDeck(); // Initial update
    }

    initPianoEvents() {
        const pianoKeys = document.querySelectorAll(".piano-key");
        pianoKeys.forEach(key => {
            key.addEventListener("pointerdown", (e) => {
                e.preventDefault();
                const freq = parseFloat(key.dataset.note);
                this.audio.playFrequency(freq);
            });
        });
    }

    birthdayTrigger() {
        const waxSeal = document.getElementById("waxSeal");
        const instr = document.getElementById("instructionText");
        
        if (waxSeal && waxSeal.classList.contains("locked")) {
            waxSeal.classList.remove("locked");
            if (instr) instr.innerText = "The countdown is complete! Click the seal to open... 💖";
            
            this.audio.playUnlockSound();
            this.confetti.trigger(60, window.innerWidth / 2, window.innerHeight / 2);
        }

        // Continuous confetti celebration shower
        setInterval(() => {
            this.confetti.trigger(25, Math.random() * window.innerWidth, window.innerHeight);
        }, 1800);
    }
}

// Orchestrate startup on DOM load
window.addEventListener("DOMContentLoaded", () => {
    window.birthdayApp = new App();
});
