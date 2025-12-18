document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('start-btn');
    const startScreen = document.getElementById('start-screen');
    const celebrationContainer = document.getElementById('celebration-container');
    const video = document.getElementById('bg-video');
    const typedTextElement = document.getElementById('typed-text');
    const celebrationElements = document.getElementById('celebration-elements');

    const birthdayMessage = "On this special day, we look back at the beautiful moments shared... Your journey is unique and wonderful. May this year bring you more joy, laughter, and cinematic memories. Happy Birthday TAHA (ان شاءالله تجيب باك ب18)";

    startBtn.addEventListener('click', () => {
        // 1. Fade out the start screen
        startScreen.classList.add('hidden');

        // 2. Show celebration container and play video
        celebrationContainer.classList.remove('hidden');

        // محاولة تشغيل الفيديو مع معالجة الأخطاء للتأكد
        console.log("Starting background video...");
        video.play().then(() => {
            console.log("Background video is playing!");
        }).catch(err => {
            console.error("Video play failed:", err);
            // قد يكون السبب هو المتصفح أو أن الفيديو غير موجود
        });

        // 3. Start falling elements
        initCelebration();

        // 4. Start typing the story
        typeWriter(birthdayMessage, 0);
    });

    function initCelebration() {
        // يمكنك إضافة .webm أو .mp4 أو .png أو .gif
        const assets = ['balloon.webm', 'baloon.png', 'cake.png', 'cake.webm'];

        setInterval(() => {
            const randomAsset = assets[Math.floor(Math.random() * assets.length)];
            createFallingElement(randomAsset);
        }, 600);
    }

    function createFallingElement(src) {
        // التحقق إذا كان العنصر فيديو (مثل .webm)
        const isVideo = src.toLowerCase().endsWith('.webm') || src.toLowerCase().endsWith('.mp4');
        const element = document.createElement(isVideo ? 'video' : 'img');

        element.src = src;
        element.classList.add('falling-asset');

        if (isVideo) {
            element.autoplay = true;
            element.loop = true;
            element.muted = true;
            element.playsInline = true;
            element.setAttribute('webkit-playsinline', 'true');
        }

        // Randomize properties
        const size = Math.random() * (120 - 60) + 60;
        const left = Math.random() * 95;
        const duration = Math.random() * (7 - 4) + 4;
        const delay = Math.random() * 1;

        element.style.width = `${size}px`;
        element.style.left = `${left}%`;
        element.style.animation = `fall ${duration}s linear ${delay}s forwards`;

        celebrationElements.appendChild(element);

        // Remove element after animation finishes
        setTimeout(() => {
            element.remove();
        }, (duration + delay) * 1100);
    }

    function typeWriter(text, i) {
        if (i < text.length) {
            typedTextElement.innerHTML += text.charAt(i);
            setTimeout(() => typeWriter(text, i + 1), 60);
        }
    }
});
