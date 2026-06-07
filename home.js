document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. LOGIKA UTAMA BACKSOUND AUDIO LOKAL ---
    const audio = document.getElementById('weddingMusic');
    const musicToggle = document.getElementById('musicToggle');
    const musicIcon = document.getElementById('musicIcon');
    let isPlaying = false;

    function toggleMusic() {
        if (isPlaying) {
            audio.pause();
            musicIcon.classList.remove('fa-spin');
            musicIcon.className = 'fas fa-play';
        } else {
            audio.play().catch(error => {
                console.log("Interaksi pengguna diperlukan terlebih dahulu oleh kebijakan browser.");
            });
            musicIcon.className = 'fas fa-music fa-spin';
        }
        isPlaying = !isPlaying;
    }

    if (musicToggle) {
        musicToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMusic();
        });
    }

    document.body.addEventListener('click', () => {
        if (!isPlaying) {
            toggleMusic();
        }
    }, { once: true });


    // --- 2. LOGIKA ROTASI OTOMATIS AYAT AL-QUR'AN (FADE TRANSITION) ---
    const quotes = [
        {
            text: "\"Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berpikir.\"",
            ref: "(QS. Ar-Rum: 21)"
        },
        {
            text: "\"Dan segala sesuatu Kami ciptakan berpasang-pasangan agar kamu mengingat (kebesaran Allah).\"",
            ref: "(QS. Az-Zariyat: 49)"
        },
        {
            text: "\"Dan Kami menciptakan kamu berpasang-pasangan.\"",
            ref: "(QS. An-Naba: 8)"
        },
        {
            text: "\"Ya Tuhan kami, anugerahkanlah kepada kami pasangan kami dan keturunan kami sebagai penyenang hati (kami), dan jadikanlah kami imam bagi orang-orang yang bertakwa.\"",
            ref: "(QS. Al-Furqan: 74)"
        }
    ];

    const quoteText = document.getElementById("philosophical-quote");
    const quoteRef = document.getElementById("quote-reference");

    if (quoteText && quoteRef) {
        let currentQuoteIndex = 0;
        
        // Inisialisasi konten awal saat halaman pertama kali dimuat
        quoteText.textContent = quotes[currentQuoteIndex].text;
        quoteRef.textContent = quotes[currentQuoteIndex].ref;
        
        // Menerapkan gaya transisi CSS via DOM agar animasi terasa halus
        quoteText.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        quoteRef.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        
        setInterval(() => {
            // Langkah A: Efek menghilang (Fade Out)
            quoteText.style.opacity = 0;
            quoteText.style.transform = "translateY(10px)";
            quoteRef.style.opacity = 0;
            quoteRef.style.transform = "translateY(10px)";
            
            setTimeout(() => {
                // Langkah B: Mengganti teks internal saat elemen tidak terlihat
                currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
                
                quoteText.textContent = quotes[currentQuoteIndex].text;
                quoteRef.textContent = quotes[currentQuoteIndex].ref;
                
                // Langkah C: Efek memunculkan kembali teks baru (Fade In)
                quoteText.style.opacity = 1;
                quoteText.style.transform = "translateY(0)";
                quoteRef.style.opacity = 1;
                quoteRef.style.transform = "translateY(0)";
            }, 600); // Durasi delay transisi disesuaikan dengan waktu efek CSS (0.6 detik)
        }, 8000); // Teks otomatis berganti ke ayat berikutnya setiap 8 detik
    }


    // --- 3. LOGIKA KLIPBORD SALIN REKENING & ALAMAT ---
    const copyPriaBtn = document.getElementById('copyPriaBtn');
    const copyWanitaBtn = document.getElementById('copyWanitaBtn');
    const copyAlamatBtn = document.getElementById('copyAlamatBtn');

    function copyToClipboard(elementId, successMsg) {
        const element = document.getElementById(elementId);
        if (element) {
            const textToCopy = element.innerText;
            navigator.clipboard.writeText(textToCopy)
                .then(() => {
                    alert(successMsg || 'Berhasil disalin!');
                })
                .catch(err => {
                    console.error('Gagal menyalin text: ', err);
                });
        }
    }

    if (copyPriaBtn) {
        copyPriaBtn.addEventListener('click', () => copyToClipboard('rekPria', 'Nomor rekening Mandiri berhasil disalin!'));
    }
    if (copyWanitaBtn) {
        copyWanitaBtn.addEventListener('click', () => copyToClipboard('rekWanita', 'Nomor rekening BCA berhasil disalin!'));
    }
    if (copyAlamatBtn) {
        copyAlamatBtn.addEventListener('click', () => copyToClipboard('alamatKadoText', 'Alamat lengkap pengiriman berhasil disalin!'));
    }


    // --- 4. LOGIKA ACCORDION (SHOW / HIDE GIFT SECTION) ---
    const toggleTransferBtn = document.getElementById('toggleTransferBtn');
    const contentTransfer = document.getElementById('contentTransfer');
    const arrowTransfer = document.getElementById('arrowTransfer');

    const toggleKadoBtn = document.getElementById('toggleKadoBtn');
    const contentKado = document.getElementById('contentKado');
    const arrowKado = document.getElementById('arrowKado');

    function setupAccordion(button, content, arrow) {
        if (button && content && arrow) {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                const isHidden = content.classList.contains('hidden');
                
                if (isHidden) {
                    content.classList.remove('hidden');
                    arrow.classList.add('rotate-180');
                } else {
                    content.classList.add('hidden');
                    arrow.classList.remove('rotate-180');
                }
            });
        }
    }

    setupAccordion(toggleTransferBtn, contentTransfer, arrowTransfer);
    setupAccordion(toggleKadoBtn, contentKado, arrowKado);


    // --- 5. LOGIKA EFEK SPARKLE EMAS PREMIUM ---
    const canvas = document.getElementById('sparkleCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let sparkles = [];

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        class Sparkle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = canvas.height + Math.random() * 50;
                this.size = Math.random() * 3 + 1;
                this.speedY = Math.random() * 1 + 0.5; 
                this.speedX = Math.sin(Math.random() * 2) * 0.3;
                const goldColors = ['rgba(223, 186, 107, ', 'rgba(178, 141, 70, ', 'rgba(255, 240, 200, '];
                this.colorBase = goldColors[Math.floor(Math.random() * goldColors.length)];
                this.alpha = Math.random() * 0.6 + 0.2;
                this.fadeSpeed = Math.random() * 0.005 + 0.002;
            }

            update() {
                this.y -= this.speedY;
                this.x += this.speedX;
                this.alpha -= this.fadeSpeed;
            }

            draw() {
                ctx.save();
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.colorBase + this.alpha + ')';
                ctx.shadowBlur = 10;
                ctx.shadowColor = '#dfba6b';
                ctx.fill();
                ctx.restore();
            }
        }

        function initSparkles() {
            if (sparkles.length < 50 && Math.random() < 0.1) {
                sparkles.push(new Sparkle());
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            initSparkles();
            
            for (let i = 0; i < sparkles.length; i++) {
                sparkles[i].update();
                sparkles[i].draw();
                
                if (sparkles[i].alpha <= 0 || sparkles[i].y < 0) {
                    sparkles.splice(i, 1);
                    i--;
                }
            }
            requestAnimationFrame(animate);
        }
        animate();
    }
});