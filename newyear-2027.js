// Dedicated Happy New Year 2027 Blessing App for Shantu
// Features interactive fireworks canvas, gentle chimes, swipeable blessing cards, and printable certificate

document.addEventListener('DOMContentLoaded', () => {
    let currentCardIndex = 0;
    const totalCards = 5;
    let isMusicPlaying = false;
    let fortuneIndex = 0;
    let activePlaceTheme = 'theme-ladakh';
    let activePlaceIndex = 0;

    // Elements
    const introOverlay = document.getElementById('introOverlay');
    const openBlessingBtn = document.getElementById('openBlessingBtn');
    const cards = document.querySelectorAll('.carousel-stage .card-item');
    const prevBtn = document.getElementById('prevCardBtn');
    const nextBtn = document.getElementById('nextCardBtn');
    const progressSegments = document.querySelectorAll('.progress-segment');
    const pageNavPills = document.querySelectorAll('.page-nav-pill');
    const storyCounterText = document.getElementById('storyCounterText');
    const viewModeBtn = document.getElementById('viewModeBtn');
    const modeIcon = document.getElementById('modeIcon');
    const modeText = document.getElementById('modeText');
    const audioToggleBtn = document.getElementById('audioToggleBtn');

    // Interactive Card Controls
    const heroStages = [
        document.getElementById('heroStage1'),
        document.getElementById('heroStage2'),
        document.getElementById('heroStage3'),
        document.getElementById('heroStage4'),
        document.getElementById('heroStage5')
    ];
    const placeCards = Array.from(document.querySelectorAll('.place-card-item'));
    const placeVideoIframe = document.getElementById('placeVideoIframe');
    const placeVideoPoster = document.getElementById('placeVideoPoster');
    const videoNowPlayingText = document.getElementById('videoNowPlayingText');
    const openYtVideoLink = document.getElementById('openYtVideoLink');
    const prevPlaceVideoBtn = document.getElementById('prevPlaceVideoBtn');
    const nextPlaceVideoBtn = document.getElementById('nextPlaceVideoBtn');
    const openCinemaModalBtn = document.getElementById('openCinemaModalBtn');
    const sceneDestinationBadge = document.getElementById('sceneDestinationBadge');
    const sceneBadgeIcon = document.getElementById('sceneBadgeIcon');
    const sceneBadgeTitle = document.getElementById('sceneBadgeTitle');
    const sceneCaption = document.getElementById('sceneCaption');
    const sceneWeatherLayer = document.getElementById('sceneWeatherLayer');
    const chosenPlacesText = document.getElementById('chosenPlacesText');
    const sealTravelBtn = document.getElementById('sealTravelBtn');
    const sendPlacesWhatsAppBtn = document.getElementById('sendPlacesWhatsAppBtn');
    const btnFireworks1 = document.getElementById('btnFireworks1');
    const btnOpenLetter1 = document.getElementById('btnOpenLetter1');
    const blessingCards = document.querySelectorAll('.blessing-pill-card');
    const claimAllBlessingsBtn = document.getElementById('claimAllBlessingsBtn');
    const blessingCountChip = document.getElementById('blessingCountChip');
    const fortuneText = document.getElementById('fortuneText');
    const drawFortuneBtn = document.getElementById('drawFortuneBtn');
    const acceptBlessingBtn = document.getElementById('acceptBlessingBtn');
    const sendWishReplyBtn = document.getElementById('sendWishReplyBtn');
    const openCertBtn = document.getElementById('openCertBtn');
    const shareCardBtn = document.getElementById('shareCardBtn');

    // Modals
    const celebrationModal = document.getElementById('celebrationModal');
    const closeCelebrationBtn = document.getElementById('closeCelebrationBtn');
    const viewCertFromCelebration = document.getElementById('viewCertFromCelebration');
    const whatsappFromCelebration = document.getElementById('whatsappFromCelebration');
    const certificateModal = document.getElementById('certificateModal');
    const closeCertBtn = document.getElementById('closeCertBtn');
    const printCertBtn = document.getElementById('printCertBtn');
    const letterModal = document.getElementById('letterModal');
    const letterModalBtn = document.getElementById('letterModalBtn');
    const closeLetterBtn = document.getElementById('closeLetterBtn');
    const copyLetterBtn = document.getElementById('copyLetterBtn');
    const placeVideoModal = document.getElementById('placeVideoModal');
    const closeVideoModalBtn = document.getElementById('closeVideoModalBtn');
    const cinemaVideoIframe = document.getElementById('cinemaVideoIframe');
    const cinemaModalTitle = document.getElementById('cinemaModalTitle');
    const cinemaModalCaption = document.getElementById('cinemaModalCaption');
    const cinemaYtLink = document.getElementById('cinemaYtLink');
    const cinemaPrevBtn = document.getElementById('cinemaPrevBtn');
    const cinemaNextBtn = document.getElementById('cinemaNextBtn');

    const toastNotice = document.getElementById('toastNotice');
    const toastMsg = document.getElementById('toastMsg');
    const toastIcon = document.getElementById('toastIcon');

    function triggerHaptic(pattern = 12) {
        if (navigator.vibrate) {
            try {
                navigator.vibrate(pattern);
            } catch (e) {}
        }
    }

    let toastTimer = null;
    function showToast(message, icon = '✨') {
        if (!toastNotice) return;
        toastMsg.textContent = message;
        toastIcon.textContent = icon;
        toastNotice.classList.add('show');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastNotice.classList.remove('show');
        }, 3200);
    }

    // ======================================================================
    // 1. LIVE TWINKLING STARS & 2027 FIREWORKS CANVAS
    // ======================================================================
    const canvas = document.getElementById('fireworksCanvas');
    const ctx = canvas ? canvas.getContext('2d') : null;
    const stars = [];
    const bursts = [];

    function resizeCanvas() {
        if (!canvas || !ctx) return;
        const dpr = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.scale(dpr, dpr);
    }

    function initStars() {
        stars.length = 0;
        const count = Math.min(85, Math.floor((window.innerWidth * window.innerHeight) / 9000));
        for (let i = 0; i < count; i++) {
            stars.push({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                r: 0.7 + Math.random() * 1.6,
                phase: Math.random() * Math.PI * 2,
                speed: 0.015 + Math.random() * 0.03
            });
        }
    }

    function launchFirework(x, y, count = 48) {
        const palette = ['#FF4B72', '#D81E5B', '#FF8FA3', '#FB6F92', '#C77DFF', '#FFB703'];
        const primaryColor = palette[Math.floor(Math.random() * palette.length)];
        const secondaryColor = palette[Math.floor(Math.random() * palette.length)];

        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 1.6 + Math.random() * 5.2;
            bursts.push({
                x,
                y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 0.8,
                size: 1.8 + Math.random() * 2.8,
                color: i % 2 === 0 ? primaryColor : secondaryColor,
                alpha: 1,
                decay: 0.012 + Math.random() * 0.012,
                gravity: 0.055
            });
        }
    }

    function celebrateFireworks() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        launchFirework(w * 0.5, h * 0.35, 65);
        setTimeout(() => launchFirework(w * 0.28, h * 0.3, 50), 200);
        setTimeout(() => launchFirework(w * 0.72, h * 0.32, 50), 380);
    }

    function spawnShootingStar() {
        shootingStars.push({
            x: Math.random() * window.innerWidth * 0.75,
            y: Math.random() * window.innerHeight * 0.35,
            vx: 6 + Math.random() * 5,
            vy: 2.5 + Math.random() * 2.5,
            len: 45 + Math.random() * 40,
            alpha: 1
        });
    }

    const shootingStars = [];
    const fallingPetals = [];

    function showerFlowers(x = window.innerWidth / 2, y = window.innerHeight * 0.28, count = 42) {
        const colors = ['#FF4B72', '#FF8FA3', '#FB6F92', '#FF70A6', '#E0AAFF', '#FFB703'];
        for (let i = 0; i < count; i++) {
            fallingPetals.push({
                x: x + (Math.random() - 0.5) * 260,
                y: y + (Math.random() - 0.5) * 80,
                vx: (Math.random() - 0.5) * 2.8,
                vy: 1.4 + Math.random() * 2.8,
                size: 5 + Math.random() * 6,
                rot: Math.random() * Math.PI * 2,
                rotSpeed: (Math.random() - 0.5) * 0.12,
                sway: Math.random() * Math.PI * 2,
                color: colors[Math.floor(Math.random() * colors.length)],
                alpha: 1,
                decay: 0.006 + Math.random() * 0.006,
                isBlossom: i % 3 === 0
            });
        }
    }

    function animateCanvas() {
        if (!ctx) return;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        // Draw twinkling pink sparkles
        for (const s of stars) {
            s.phase += s.speed;
            const alpha = 0.18 + 0.45 * (0.5 + 0.5 * Math.sin(s.phase));
            ctx.fillStyle = `rgba(255, 75, 114, ${alpha.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
        }

        // Draw pink shooting stars
        for (let i = shootingStars.length - 1; i >= 0; i--) {
            const st = shootingStars[i];
            st.x += st.vx;
            st.y += st.vy;
            st.alpha -= 0.024;
            if (st.alpha <= 0) {
                shootingStars.splice(i, 1);
                continue;
            }
            ctx.save();
            ctx.globalAlpha = st.alpha;
            const grad = ctx.createLinearGradient(st.x, st.y, st.x - st.len, st.y - st.len * 0.42);
            grad.addColorStop(0, '#FF4B72');
            grad.addColorStop(1, 'rgba(255, 143, 163, 0)');
            ctx.strokeStyle = grad;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(st.x, st.y);
            ctx.lineTo(st.x - st.len, st.y - st.len * 0.42);
            ctx.stroke();
            ctx.restore();
        }

        // Draw showering flower petals & blossoms
        for (let i = fallingPetals.length - 1; i >= 0; i--) {
            const fl = fallingPetals[i];
            fl.sway += 0.05;
            fl.x += fl.vx + Math.sin(fl.sway) * 0.7;
            fl.y += fl.vy;
            fl.rot += fl.rotSpeed;
            fl.alpha -= fl.decay;

            if (fl.alpha <= 0 || fl.y > window.innerHeight + 30) {
                fallingPetals.splice(i, 1);
                continue;
            }

            ctx.save();
            ctx.globalAlpha = Math.max(0, fl.alpha);
            ctx.translate(fl.x, fl.y);
            ctx.rotate(fl.rot);
            ctx.fillStyle = fl.color;
            if (fl.isBlossom) {
                for (let p = 0; p < 5; p++) {
                    ctx.rotate((Math.PI * 2) / 5);
                    ctx.beginPath();
                    ctx.ellipse(0, fl.size * 0.65, fl.size * 0.36, fl.size * 0.55, 0, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.fillStyle = '#FFEAA7';
                ctx.beginPath();
                ctx.arc(0, 0, fl.size * 0.28, 0, Math.PI * 2);
                ctx.fill();
            } else {
                ctx.beginPath();
                ctx.ellipse(0, 0, fl.size, fl.size * 0.55, 0, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        }

        // Draw active firework sparks
        for (let i = bursts.length - 1; i >= 0; i--) {
            const p = bursts[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += p.gravity;
            p.vx *= 0.985;
            p.alpha -= p.decay;

            if (p.alpha <= 0) {
                bursts.splice(i, 1);
                continue;
            }

            ctx.save();
            ctx.globalAlpha = Math.max(0, p.alpha);
            ctx.fillStyle = p.color;
            ctx.shadowBlur = 8;
            ctx.shadowColor = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        requestAnimationFrame(animateCanvas);
    }

    if (canvas && ctx) {
        resizeCanvas();
        initStars();
        animateCanvas();
        window.addEventListener('resize', () => {
            resizeCanvas();
            initStars();
        });

        // Ambient gentle sky bursts & shooting stars
        setInterval(() => {
            if (document.hidden) return;
            launchFirework(
                window.innerWidth * (0.18 + Math.random() * 0.64),
                window.innerHeight * (0.12 + Math.random() * 0.3),
                28
            );
            if (Math.random() > 0.45) spawnShootingStar();
        }, 3200);

        // Tap anywhere in background to launch a mini firework
        document.addEventListener('click', (e) => {
            if (e.target.closest('button, a, .blessing-pill-card, .modal-card')) return;
            launchFirework(e.clientX, e.clientY, 32);
        });
    }

    // ======================================================================
    // 2. PANORAMIC GALLERY SETUP (With Live Animated Stickers)
    // ======================================================================
    const panoramicData = [
        {
            id: 1,
            icon: '🎆',
            sticker: 'ny2027_fireworks',
            title: 'Page 1 • Happy New Year 2027',
            quote: 'May 2027 be the brightest, kindest, and most rewarding year of your life, Shantu!'
        },
        {
            id: 2,
            icon: '🙏',
            sticker: 'bear_clap',
            title: 'Page 2 • 7 Golden Blessings',
            quote: 'Peace, strong health, proud success, genuine laughter, safety, abundance & forever friendship.'
        },
        {
            id: 3,
            icon: '🌸',
            sticker: 'ny2027_flower_shower',
            title: 'Page 3 • Shower of Flowers',
            quote: 'Whenever 2027 feels heavy, remember you always have a true friend standing beside you.'
        },
        {
            id: 4,
            icon: '🥂',
            sticker: 'ny2027_bears_dance',
            title: 'Page 4 • Seal 2027 Blessings',
            quote: 'Cheers to 365 blessed days ahead for Shantu in 2027!'
        },
        {
            id: 5,
            icon: '🏔️',
            sticker: 'ny2027_sparkles',
            title: 'Page 5 • Dream Places (Ladakh #1)',
            quote: 'Ladakh, Kashmir, Sikkim, Manali, Udaipur & dream places waiting for Shantu in 2027!'
        }
    ];

    const panoramicContainer = document.getElementById('panoramicContainer');
    if (panoramicContainer) {
        panoramicContainer.innerHTML = '';
        panoramicData.forEach((item, idx) => {
            const card = document.createElement('div');
            card.className = 'panoramic-card-thumb';
            card.innerHTML = `
                <div class="panoramic-thumb-label">${item.title}</div>
                <picture>
                    <source srcset="assets/stickers/${item.sticker}.webp" type="image/webp">
                    <img src="assets/stickers/${item.sticker}.gif" alt="${item.title}" class="panoramic-thumb-sticker" loading="lazy">
                </picture>
                <div class="panoramic-thumb-quote">"${item.quote}"</div>
                <div class="panoramic-thumb-pill">Open Card ${item.id} ✨</div>
            `;
            card.addEventListener('click', () => {
                triggerHaptic(15);
                document.body.classList.remove('mode-panoramic');
                modeIcon.textContent = '📑';
                modeText.textContent = 'All Cards';
                updateCard(idx);
                showToast(`Opened ${item.title}`, item.icon);
            });
            panoramicContainer.appendChild(card);
        });
    }

    // ======================================================================
    // 3. INTRO OPEN & AUDIO TOGGLE
    // ======================================================================
    openBlessingBtn.addEventListener('click', () => {
        triggerHaptic([30, 50, 30]);
        if (window.cuteAudio) {
            window.cuteAudio.playEnvelopeOpen();
            window.cuteAudio.startMusic();
            isMusicPlaying = true;
            audioToggleBtn.textContent = '🎵';
        }
        celebrateFireworks();
        introOverlay.classList.add('opened');
        showToast('Happy New Year 2027, Shantu! 🎆✨', '🥂');
    });

    audioToggleBtn.addEventListener('click', () => {
        triggerHaptic(12);
        if (!window.cuteAudio) return;
        if (!isMusicPlaying) {
            window.cuteAudio.startMusic();
            isMusicPlaying = true;
            audioToggleBtn.textContent = '🎵';
            showToast('New Year chimes playing 🎶', '🎵');
        } else {
            const muted = window.cuteAudio.toggleMute();
            audioToggleBtn.textContent = muted ? '🔇' : '🎵';
            showToast(muted ? 'Sound muted' : 'Sound unmuted', muted ? '🔇' : '🎵');
        }
    });

    // ======================================================================
    // 4. CAROUSEL NAVIGATION & MOBILE SWIPE
    // ======================================================================
    function updateCard(index) {
        if (index < 0 || index >= totalCards) return;
        currentCardIndex = index;
        triggerHaptic(10);

        cards.forEach((card, idx) => {
            card.classList.toggle('active', idx === currentCardIndex);
        });
        progressSegments.forEach((seg, idx) => {
            seg.classList.toggle('active', idx === currentCardIndex);
            seg.classList.toggle('completed', idx < currentCardIndex);
        });
        pageNavPills.forEach((pill, idx) => {
            pill.classList.toggle('active', idx === currentCardIndex);
        });

        storyCounterText.textContent = `Page ${currentCardIndex + 1} / ${totalCards}`;
        prevBtn.disabled = currentCardIndex === 0;
        nextBtn.disabled = currentCardIndex === totalCards - 1;

        if (window.cuteAudio) {
            window.cuteAudio.playCardFlip();
        }
        if (currentCardIndex === 2) {
            showerFlowers(window.innerWidth / 2, window.innerHeight * 0.25, 45);
        }
        if (currentCardIndex === 4) {
            triggerDestinationBurst(activePlaceTheme, window.innerWidth / 2, window.innerHeight * 0.25);
            activatePlaceByIndex(activePlaceIndex, false);
        } else if (placeVideoIframe && placeVideoIframe.src !== 'about:blank') {
            placeVideoIframe.src = 'about:blank';
        }
    }

    prevBtn.addEventListener('click', () => {
        if (currentCardIndex > 0) updateCard(currentCardIndex - 1);
    });
    nextBtn.addEventListener('click', () => {
        if (currentCardIndex < totalCards - 1) updateCard(currentCardIndex + 1);
    });
    progressSegments.forEach((seg, idx) => seg.addEventListener('click', () => updateCard(idx)));
    pageNavPills.forEach((pill, idx) => pill.addEventListener('click', () => updateCard(idx)));

    window.addEventListener('keydown', (e) => {
        if (document.body.classList.contains('mode-panoramic')) return;
        if (e.key === 'ArrowRight' && currentCardIndex < totalCards - 1) updateCard(currentCardIndex + 1);
        if (e.key === 'ArrowLeft' && currentCardIndex > 0) updateCard(currentCardIndex - 1);
    });

    let touchStartX = 0;
    let touchStartY = 0;
    const carouselStage = document.getElementById('carouselStage');
    if (carouselStage) {
        carouselStage.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].clientX;
            touchStartY = e.changedTouches[0].clientY;
        }, { passive: true });
        carouselStage.addEventListener('touchend', (e) => {
            const diffX = e.changedTouches[0].clientX - touchStartX;
            const diffY = e.changedTouches[0].clientY - touchStartY;
            if (Math.abs(diffX) > Math.abs(diffY) * 1.2 && Math.abs(diffX) > 35) {
                if (diffX < 0 && currentCardIndex < totalCards - 1) updateCard(currentCardIndex + 1);
                if (diffX > 0 && currentCardIndex > 0) updateCard(currentCardIndex - 1);
            }
        }, { passive: true });
    }

    viewModeBtn.addEventListener('click', () => {
        triggerHaptic(12);
        const isPanoramic = document.body.classList.toggle('mode-panoramic');
        modeIcon.textContent = isPanoramic ? '📖' : '📑';
        modeText.textContent = isPanoramic ? 'Story View' : 'All Cards';
        showToast(isPanoramic ? 'Showing all 5 blessing cards 📑' : 'Story card view 📖', '✨');
    });

    // ======================================================================
    // 5. CARD INTERACTIONS (STICKER POPS, FIREWORKS, 7 BLESSINGS, FORTUNE)
    // ======================================================================
    function spawnStickerBurst(stickerName, x, y) {
        const img = document.createElement('img');
        img.src = `assets/stickers/${stickerName}.webp`;
        img.onerror = () => {
            img.src = `assets/stickers/${stickerName}.gif`;
        };
        img.className = 'floating-sticker-burst';
        img.style.left = `${x}px`;
        img.style.top = `${y}px`;
        document.body.appendChild(img);
        setTimeout(() => img.remove(), 1450);
    }

    const stageStickers = ['ny2027_fireworks', 'bear_clap', 'ny2027_flower_shower', 'ny2027_bears_dance', 'ny2027_sparkles'];
    heroStages.forEach((stage, i) => {
        if (!stage) return;
        stage.addEventListener('click', (e) => {
            e.stopPropagation();
            triggerHaptic([20, 30]);
            const frame = stage.querySelector('.hero-sticker-frame');
            if (frame) {
                frame.classList.remove('sticker-popped');
                void frame.offsetWidth;
                frame.classList.add('sticker-popped');
            }
            const rect = stage.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            if (i === 2) {
                showerFlowers(cx, cy, 55);
            } else if (i === 4) {
                stage.classList.remove('scene-pop');
                void stage.offsetWidth;
                stage.classList.add('scene-pop');
                triggerDestinationBurst(activePlaceTheme, cx, cy);
            } else {
                launchFirework(cx, cy, 55);
            }
            spawnStickerBurst(stageStickers[i % stageStickers.length], cx, cy);
            if (window.cuteAudio) window.cuteAudio.playCheckPop();
            const msgs = [
                'Wishing Shantu a sparkling Happy New Year 2027! 🎆',
                'Cheering for all your blessings & happiness in 2027! 👏',
                'Showering fresh flowers & pure blessings on Shantu! 🌸🌺',
                'Celebration time — Happy New Year 2027, Shantu! 💃',
                'May your 2027 adventures begin in Ladakh & shine everywhere! 🏔️✈️'
            ];
            showToast(msgs[i % msgs.length], '✨');
        });
    });

    // ======================================================================
    // 5B. PAGE 5: 2027 DREAM PLACES INTERACTIVE ANIMATION & SELECTION
    // ======================================================================
    const weatherMap = {
        'theme-ladakh': ['❄️', '✨', '🏔️', '🌸'],
        'theme-kashmir': ['🌷', '🌸', '❄️', '✨'],
        'theme-sikkim': ['⛰️', '🌸', '☁️', '✨'],
        'theme-manali': ['❄️', '🌲', '❄️', '⭐'],
        'theme-udaipur': ['🌅', '✨', '🏰', '💛'],
        'theme-goa': ['🌊', '🌴', '☀️', '✨'],
        'theme-world': ['✈️', '🎈', '🌟', '🌍']
    };

    function triggerDestinationBurst(theme, x, y) {
        if (theme === 'theme-kashmir' || theme === 'theme-sikkim') {
            showerFlowers(x, y, 48);
        } else if (theme === 'theme-ladakh' || theme === 'theme-manali') {
            showerFlowers(x, y, 36);
            launchFirework(x, y - 30, 36);
        } else {
            launchFirework(x, y, 52);
        }
    }

    function getChosenPlaces() {
        return Array.from(document.querySelectorAll('.place-card-item.chosen')).map(el => el.dataset.place);
    }

    function updateChosenPlacesSummary() {
        if (!chosenPlacesText) return;
        const chosen = getChosenPlaces();
        if (chosen.length === 0) {
            chosenPlacesText.textContent = 'Tap any place above to choose!';
        } else {
            chosenPlacesText.textContent = `${chosen.join(', ')} (${chosen.length} ${chosen.length === 1 ? 'place' : 'places'})`;
        }
    }

    function getEmbedUrl(videoId, unmuted = false) {
        const muteParam = unmuted ? '' : '&mute=1';
        return `https://www.youtube.com/embed/${videoId}?autoplay=1${muteParam}&playsinline=1&rel=0`;
    }

    function activatePlaceByIndex(index, showToastMsg = true) {
        if (!placeCards.length) return;
        const safeIdx = (index + placeCards.length) % placeCards.length;
        const card = placeCards[safeIdx];
        activePlaceIndex = safeIdx;

        placeCards.forEach((c, idx) => {
            c.classList.toggle('active-playing', idx === safeIdx);
            const watchBtn = c.querySelector('.place-watch-btn');
            if (watchBtn) watchBtn.textContent = idx === safeIdx ? '▶ Playing' : '▶ Video';
        });

        const theme = card.dataset.theme || 'theme-ladakh';
        const placeName = card.dataset.place || 'Ladakh';
        const icon = card.dataset.icon || '🏔️';
        const videoId = card.dataset.video || 'ZFLsBXFK3Pc';
        const videoTitle = card.dataset.videotitle || placeName;
        const caption = card.dataset.caption || '';
        activePlaceTheme = theme;

        const heroStage5 = heroStages[4];
        if (heroStage5) {
            heroStage5.className = `travel-scene-stage travel-scene-compact ${theme}`;
            void heroStage5.offsetWidth;
            heroStage5.classList.add('scene-pop');
        }
        if (sceneBadgeIcon) sceneBadgeIcon.textContent = icon;
        if (sceneBadgeTitle) {
            sceneBadgeTitle.textContent = placeName === 'Ladakh'
                ? `#1 Top Dream: ${placeName} ✨`
                : `Dream Place: ${placeName} ✨`;
        }
        if (sceneCaption && caption) sceneCaption.textContent = caption;
        if (sceneWeatherLayer) {
            const drops = weatherMap[theme] || weatherMap['theme-ladakh'];
            const els = sceneWeatherLayer.querySelectorAll('.w-drop');
            els.forEach((el, idx) => {
                if (drops[idx]) el.textContent = drops[idx];
            });
        }

        if (placeVideoPoster) placeVideoPoster.src = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
        if (videoNowPlayingText) videoNowPlayingText.textContent = `Real 4K View: ${videoTitle} ${icon}`;
        if (openYtVideoLink) openYtVideoLink.href = `https://www.youtube.com/watch?v=${videoId}`;

        if (placeVideoIframe) {
            const nextSrc = getEmbedUrl(videoId, false);
            if (!placeVideoIframe.src || !placeVideoIframe.src.includes(videoId)) {
                placeVideoIframe.src = nextSrc;
            }
        }

        if (placeVideoModal && placeVideoModal.classList.contains('show')) {
            updateCinemaModalContent(card);
        }

        if (showToastMsg) {
            const rect = card.getBoundingClientRect();
            triggerDestinationBurst(theme, rect.left + rect.width / 2, rect.top);
            if (window.cuteAudio) window.cuteAudio.playCheckPop();
            showToast(card.dataset.msg || `Playing real 4K view of ${placeName}! 🎥`, icon);
        }
    }

    function updateCinemaModalContent(card) {
        if (!card) return;
        const placeName = card.dataset.place || 'Ladakh';
        const icon = card.dataset.icon || '🏔️';
        const videoId = card.dataset.video || 'ZFLsBXFK3Pc';
        const videoTitle = card.dataset.videotitle || placeName;
        const caption = card.dataset.caption || '';

        if (cinemaModalTitle) cinemaModalTitle.textContent = `${icon} ${videoTitle}`;
        if (cinemaModalCaption) cinemaModalCaption.textContent = caption;
        if (cinemaYtLink) cinemaYtLink.href = `https://www.youtube.com/watch?v=${videoId}`;
        if (cinemaVideoIframe) cinemaVideoIframe.src = getEmbedUrl(videoId, true);
    }

    function openCinemaModal() {
        const card = placeCards[activePlaceIndex];
        if (!card || !placeVideoModal) return;
        triggerHaptic(20);
        if (placeVideoIframe) placeVideoIframe.src = 'about:blank';
        updateCinemaModalContent(card);
        placeVideoModal.classList.add('show');
    }

    function closeCinemaModal() {
        if (!placeVideoModal) return;
        placeVideoModal.classList.remove('show');
        if (cinemaVideoIframe) cinemaVideoIframe.src = 'about:blank';
        if (currentCardIndex === 4) {
            activatePlaceByIndex(activePlaceIndex, false);
        }
    }

    placeCards.forEach((card, idx) => {
        const statusBtn = card.querySelector('.place-status');
        const watchBtn = card.querySelector('.place-watch-btn');

        if (statusBtn) {
            statusBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                triggerHaptic([16, 20]);
                card.classList.toggle('chosen');
                const isChosen = card.classList.contains('chosen');
                statusBtn.textContent = isChosen ? 'Chosen ✓' : 'Choose';
                updateChosenPlacesSummary();
                if (window.cuteAudio) window.cuteAudio.playCheckPop();
                if (isChosen) {
                    activatePlaceByIndex(idx, true);
                } else {
                    showToast(`Removed ${card.dataset.place} from chosen list`, '✈️');
                }
            });
        }

        if (watchBtn) {
            watchBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                triggerHaptic(18);
                if (!card.classList.contains('chosen')) {
                    card.classList.add('chosen');
                    if (statusBtn) statusBtn.textContent = 'Chosen ✓';
                    updateChosenPlacesSummary();
                }
                activatePlaceByIndex(idx, true);
            });
        }

        card.addEventListener('click', (e) => {
            e.stopPropagation();
            triggerHaptic([20, 30]);
            if (!card.classList.contains('chosen')) {
                card.classList.add('chosen');
                if (statusBtn) statusBtn.textContent = 'Chosen ✓';
                updateChosenPlacesSummary();
            }
            activatePlaceByIndex(idx, true);
        });
    });

    if (prevPlaceVideoBtn) {
        prevPlaceVideoBtn.addEventListener('click', () => {
            triggerHaptic(14);
            activatePlaceByIndex(activePlaceIndex - 1, true);
        });
    }
    if (nextPlaceVideoBtn) {
        nextPlaceVideoBtn.addEventListener('click', () => {
            triggerHaptic(14);
            activatePlaceByIndex(activePlaceIndex + 1, true);
        });
    }
    if (openCinemaModalBtn) openCinemaModalBtn.addEventListener('click', openCinemaModal);
    if (closeVideoModalBtn) closeVideoModalBtn.addEventListener('click', closeCinemaModal);
    if (cinemaPrevBtn) {
        cinemaPrevBtn.addEventListener('click', () => {
            triggerHaptic(14);
            activatePlaceByIndex(activePlaceIndex - 1, false);
        });
    }
    if (cinemaNextBtn) {
        cinemaNextBtn.addEventListener('click', () => {
            triggerHaptic(14);
            activatePlaceByIndex(activePlaceIndex + 1, false);
        });
    }

    if (sealTravelBtn) {
        sealTravelBtn.addEventListener('click', () => {
            triggerHaptic([35, 50, 35]);
            const chosen = getChosenPlaces();
            celebrateFireworks();
            showerFlowers(window.innerWidth / 2, window.innerHeight * 0.3, 55);
            if (window.cuteAudio) window.cuteAudio.playCelebrationFanfare();
            if (chosen.length > 0) {
                showToast(`2027 Travel Wish Sealed: ${chosen.join(', ')}! ✈️✨`, '🏔️');
            } else {
                showToast('Tap your favorite dream places like Ladakh above first! 🏔️', '✈️');
            }
        });
    }

    if (sendPlacesWhatsAppBtn) {
        sendPlacesWhatsAppBtn.addEventListener('click', () => {
            triggerHaptic(15);
            const chosen = getChosenPlaces();
            const placesListText = chosen.length > 0 ? chosen.join(', ') : 'Ladakh';
            const text = encodeURIComponent(
                `Hey! For 2027, these are the beautiful places I chose to visit: ${placesListText}! Thank you for the lovely New Year card! ✈️🏔️🌸✨`
            );
            window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
        });
    }

    const stickerReactBtns = document.querySelectorAll('.sticker-react-btn');
    stickerReactBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            triggerHaptic([25, 35]);
            const stickerName = btn.dataset.sticker || 'ny2027_fireworks';
            const msg = btn.dataset.msg || 'Happy New Year 2027, Shantu! ✨';
            const rect = btn.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top;
            spawnStickerBurst(stickerName, cx, cy);
            if (stickerName === 'ny2027_flower_shower') {
                showerFlowers(cx, cy - 40, 50);
            } else {
                launchFirework(cx, cy - 40, 48);
            }
            if (window.cuteAudio) window.cuteAudio.playCheckPop();
            showToast(msg, stickerName === 'ny2027_flower_shower' ? '🌸' : '🎆');
        });
    });

    if (btnFireworks1) {
        btnFireworks1.addEventListener('click', () => {
            triggerHaptic([25, 40]);
            celebrateFireworks();
            if (window.cuteAudio) window.cuteAudio.playCelebrationFanfare();
            showToast('2027 Fireworks for Shantu! 🎆✨', '🎆');
        });
    }

    if (btnOpenLetter1) {
        btnOpenLetter1.addEventListener('click', () => {
            triggerHaptic(12);
            letterModal.classList.add('show');
            if (window.cuteAudio) window.cuteAudio.playCheckPop();
        });
    }

    function updateBlessingCounter() {
        const litCount = document.querySelectorAll('.blessing-pill-card.lit').length;
        if (blessingCountChip) blessingCountChip.textContent = `${litCount}/7`;
        return litCount;
    }

    blessingCards.forEach(card => {
        card.addEventListener('click', (e) => {
            e.stopPropagation();
            triggerHaptic(16);
            card.classList.toggle('lit');
            const isLit = card.classList.contains('lit');
            const statusEl = card.querySelector('.b-status');
            if (statusEl) statusEl.textContent = isLit ? '✨' : 'Tap';
            const count = updateBlessingCounter();
            if (window.cuteAudio) window.cuteAudio.playCheckPop();
            if (isLit) {
                const rect = card.getBoundingClientRect();
                launchFirework(rect.left + rect.width / 2, rect.top, 26);
                showToast(card.dataset.msg || 'Blessing claimed for 2027! 🌟', '🙏');
            }
            if (count === 7) {
                celebrateFireworks();
                if (window.cuteAudio) window.cuteAudio.playCelebrationFanfare();
                showToast('All 7 blessings claimed for Shantu in 2027! 🌟✨', '🥂');
            }
        });
    });

    if (claimAllBlessingsBtn) {
        claimAllBlessingsBtn.addEventListener('click', () => {
            triggerHaptic([30, 45, 30]);
            blessingCards.forEach(card => {
                card.classList.add('lit');
                const statusEl = card.querySelector('.b-status');
                if (statusEl) statusEl.textContent = '✨';
            });
            updateBlessingCounter();
            celebrateFireworks();
            if (window.cuteAudio) window.cuteAudio.playCelebrationFanfare();
            showToast('All 7 golden blessings sealed for Shantu in 2027! 🌟🎆', '🙏');
        });
    }

    const fortunes = [
        '"2027 holds an unexpected breakthrough that will make you smile from the heart!"',
        '"Every silent prayer you carried in 2026 will bloom into quiet peace in 2027."',
        '"Good health, loyal company, and proud wins are walking toward you this year, Shantu!"',
        '"May every door meant for your happiness swing wide open in 2027!"',
        '"365 fresh chances, 12 bright months, and a true friend cheering for you always!"'
    ];

    if (drawFortuneBtn && fortuneText) {
        drawFortuneBtn.addEventListener('click', () => {
            triggerHaptic(18);
            fortuneIndex = (fortuneIndex + 1) % fortunes.length;
            fortuneText.textContent = fortunes[fortuneIndex];
            const rect = drawFortuneBtn.getBoundingClientRect();
            launchFirework(rect.left + rect.width / 2, rect.top, 30);
            if (window.cuteAudio) window.cuteAudio.playCheckPop();
            showToast('New 2027 blessing drawn for Shantu! 🔮', '✨');
        });
    }

    // ======================================================================
    // 6. MODALS, CERTIFICATE, WHATSAPP & SHARE
    // ======================================================================
    function openCelebration() {
        triggerHaptic([40, 60, 40]);
        celebrateFireworks();
        showerFlowers(window.innerWidth / 2, window.innerHeight * 0.25, 50);
        if (window.cuteAudio) window.cuteAudio.playCelebrationFanfare();
        celebrationModal.classList.add('show');
    }

    function sendWhatsAppBlessingReply() {
        triggerHaptic(15);
        const text = encodeURIComponent(
            "Thank you so much for the Happy New Year 2027 blessing card! Wishing you an amazing, blessed, and joyful 2027 too! 🎆🥂✨"
        );
        window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
    }

    if (acceptBlessingBtn) acceptBlessingBtn.addEventListener('click', openCelebration);
    if (sendWishReplyBtn) sendWishReplyBtn.addEventListener('click', sendWhatsAppBlessingReply);
    if (openCertBtn) {
        openCertBtn.addEventListener('click', () => {
            triggerHaptic(15);
            certificateModal.classList.add('show');
            celebrateFireworks();
        });
    }

    if (closeCelebrationBtn) closeCelebrationBtn.addEventListener('click', () => celebrationModal.classList.remove('show'));
    if (viewCertFromCelebration) {
        viewCertFromCelebration.addEventListener('click', () => {
            celebrationModal.classList.remove('show');
            certificateModal.classList.add('show');
            celebrateFireworks();
        });
    }
    if (whatsappFromCelebration) whatsappFromCelebration.addEventListener('click', sendWhatsAppBlessingReply);

    if (closeCertBtn) closeCertBtn.addEventListener('click', () => certificateModal.classList.remove('show'));
    if (printCertBtn) printCertBtn.addEventListener('click', () => window.print());

    if (letterModalBtn) letterModalBtn.addEventListener('click', () => letterModal.classList.add('show'));
    if (closeLetterBtn) closeLetterBtn.addEventListener('click', () => letterModal.classList.remove('show'));

    if (copyLetterBtn) {
        copyLetterBtn.addEventListener('click', () => {
            const letterBody = `Dear Shantu,\n\nAs we step into 2027, I want to send you my warmest and sincerest blessings. Having a friend like you makes every year brighter.\n\nMay 2027 bless you with good health, inner peace, big success, and endless smiles. Whenever you need support, a laugh, or someone to listen—I'm always right here as your friend.\n\nHappy New Year 2027! 🎆🥂✨`;
            navigator.clipboard.writeText(letterBody).then(() => {
                showToast('Blessing letter copied! 📋', '💌');
            }).catch(() => {
                showToast('Blessing letter ready to share! 💌', '✨');
            });
        });
    }

    [celebrationModal, certificateModal, letterModal].forEach(modal => {
        if (!modal) return;
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.remove('show');
        });
    });

    if (placeVideoModal) {
        placeVideoModal.addEventListener('click', (e) => {
            if (e.target === placeVideoModal) closeCinemaModal();
        });
    }

    if (shareCardBtn) {
        shareCardBtn.addEventListener('click', () => {
            triggerHaptic(15);
            const url = window.location.href;
            const shareText = `Happy New Year 2027, Shantu! 🎆✨ I made a special animated blessing card for you: ${url}`;
            if (navigator.share) {
                navigator.share({
                    title: 'Happy New Year 2027 Blessing for Shantu',
                    text: 'A special animated Happy New Year 2027 blessing card for my dear friend Shantu.',
                    url
                }).catch(() => {});
            } else {
                navigator.clipboard.writeText(shareText).then(() => {
                    showToast('Share link copied for Shantu! 🔗', '🎆');
                }).catch(() => {
                    showToast('Ready to share with Shantu! ✨', '🔗');
                });
            }
        });
    }
});
