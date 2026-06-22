const canvas = document.getElementById('gokyuzuCanvas');
const ctx = canvas.getContext('2d');

function tuvalBoyutlandir() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
tuvalBoyutlandir();
window.addEventListener('resize', tuvalBoyutlandir);

const anilar = [
    { foto: 'medya/ani1.jpg', metin: 'Seninle ilk karşılaştığımız an...' },
    { foto: 'medya/ani2.jpg', metin: 'Gözlerine ilk baktığım o an...' },
    { foto: 'medya/ani3.jpg', metin: 'Birlikte güldüğümüz o harika gün...' },
    { foto: 'medya/ani4.jpg', metin: 'Zamanın durduğu o eşsiz saniye...' },
    { foto: 'medya/ani5.jpg', metin: 'El ele tutuştuğumuz ilk heyecan...' },
    { foto: 'medya/ani6.jpg', metin: 'Saatlerce konuştuğumuz o gece...' },
    { foto: 'medya/ani7.jpg', metin: 'Beraber kaybolduğumuz sokaklar...' },
    { foto: 'medya/ani8.jpg', metin: 'Bana kattığın onca güzel şey...' },
    { foto: 'medya/ani9.jpg', metin: 'Gözlerindeki o büyüleyici ışıltı...' },
    { foto: 'medya/ani10.jpg', metin: 'Ve birleşen yollarımız... İyi ki varsın.' }
];

let guncelAdim = 0; 
let oyunBasladi = false;
let finalModu = false;
let cizgiIlerleme = 0; 

const yildizKonumlari = [
    { x: 0.2, y: 0.2 },   
    { x: 0.5, y: 0.2 },   
    { x: 0.8, y: 0.2 },   
    { x: 0.8, y: 0.35 },  
    { x: 0.55, y: 0.35 }, 
    { x: 0.55, y: 0.6 },  
    { x: 0.55, y: 0.8 },  
    { x: 0.45, y: 0.8 },  
    { x: 0.45, y: 0.35 }, 
    { x: 0.2, y: 0.35 }   
];

const arkaPlanYildizlari = [];
for (let i = 0; i < 150; i++) {
    arkaPlanYildizlari.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        boyut: Math.random() * 2 + 1, 
        parlamaHizi: 0.01 + Math.random() * 0.02, // Parlama daha yavaş ve romantik
        alfa: Math.random(),
        tip: Math.random() > 0.8 ? 'besKollu' : 'yuvarlak', 
        hedefX: undefined,
        hedefY: undefined
    });
}

function mukemmelYildizCiz(ctx, cx, cy, disYaricap, icYaricap, parilti) {
    ctx.save();
    ctx.beginPath();
    ctx.translate(cx, cy);
    ctx.moveTo(0, -disYaricap);
    for (let i = 0; i < 5; i++) {
        ctx.rotate(Math.PI / 5);
        ctx.lineTo(0, -icYaricap);
        ctx.rotate(Math.PI / 5);
        ctx.lineTo(0, -disYaricap);
    }
    ctx.closePath();
    /* Yıldızların ışığı Rose Gold / Sıcak Şeftali tonlarına çekildi */
    ctx.fillStyle = parilti ? '#ffffff' : '#e8b4bc';
    ctx.shadowBlur = parilti ? 25 : 15;
    ctx.shadowColor = '#d48a97';
    ctx.fill();
    ctx.restore();
}

const kalpNoktalari = [];
for (let t = 0; t < Math.PI * 2; t += 0.1) {
    let x = 16 * Math.pow(Math.sin(t), 3);
    let y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    kalpNoktalari.push({ x: x * 15, y: y * 15 }); 
}

const baslangicEkrani = document.getElementById('baslangicEkrani');
const aniKarti = document.getElementById('aniKarti');
const aniFotografi = document.getElementById('aniFotografi');
const aniMetni = document.getElementById('aniMetni');
const devamButonu = document.getElementById('devamButonu');
const finalEkrani = document.getElementById('finalEkrani');
const finalMuzik = document.getElementById('finalMuzik');
const sesKaydi = document.getElementById('sesKaydi');
const sesKaydiButonu = document.getElementById('sesKaydiButonu');

window.addEventListener('click', (e) => {
    if (!oyunBasladi) {
        oyunBasladi = true;
        
        if (baslangicEkrani) {
            baslangicEkrani.style.pointerEvents = 'none'; 
            baslangicEkrani.style.transition = 'opacity 0.8s ease'; // Daha yavaş kayboluş
            baslangicEkrani.style.opacity = '0';
            
            setTimeout(() => {
                baslangicEkrani.remove(); 
            }, 800);
        }
        
        aniGoster(0);
    } else if (!finalModu && aniKarti.classList.contains('gizli')) {
        const tiklamaX = e.clientX;
        const tiklamaY = e.clientY;
        const hedefYildiz = yildizKonumlari[guncelAdim];
        const gercekX = hedefYildiz.x * canvas.width;
        const gercekY = hedefYildiz.y * canvas.height;
        const mesafe = Math.sqrt((tiklamaX - gercekX) ** 2 + (tiklamaY - gercekY) ** 2);
        if (mesafe < 40) {
            aniGoster(guncelAdim);
        }
    }
});

function aniGoster(adim) {
    if (adim >= anilar.length) return;
    aniFotografi.src = anilar[adim].foto;
    aniMetni.innerText = anilar[adim].metin;
    aniKarti.classList.remove('gizli');
    aniKarti.style.opacity = 1;
}

devamButonu.addEventListener('click', (e) => {
    e.stopPropagation(); 
    aniKarti.style.opacity = 0;
    aniKarti.classList.add('gizli');
    guncelAdim++;
    cizgiIlerleme = 0; 
    if (guncelAdim >= anilar.length) {
        finaliBaslat();
    }
});

function finaliBaslat() {
    finalModu = true;
    
    finalEkrani.classList.remove('gizli');
    finalEkrani.style.transition = 'opacity 3s ease-in-out'; // Final ekranı çok yavaş ve romantik gelir
    finalEkrani.style.opacity = 1;
    
    finalMuzik.volume = 0.5; 
    finalMuzik.play().catch(hata => console.log("Müzik çalma hatası: ", hata));

    setTimeout(() => {
        sesKaydiButonu.classList.remove('gizli');
    }, 2500); 

    arkaPlanYildizlari.forEach((yildiz, i) => {
        const hedef = kalpNoktalari[i % kalpNoktalari.length];
        yildiz.hedefX = (window.innerWidth / 2) + hedef.x;
        yildiz.hedefY = (window.innerHeight / 2) + hedef.y - 140; 
    });
}

sesKaydiButonu.addEventListener('click', (e) => {
    e.stopPropagation(); 
    
    if (sesKaydi.paused) {
        finalMuzik.pause(); 
        sesKaydi.play();
        sesKaydiButonu.innerHTML = "Durdur ⏸️";
    } else {
        sesKaydi.pause();
        finalMuzik.play();
        sesKaydiButonu.innerHTML = "Beni Dinle ▶️";
    }
});

sesKaydi.addEventListener('ended', () => {
    finalMuzik.play(); 
    sesKaydiButonu.innerHTML = "Tekrar Dinle 🎧";
});

function animasyonDongusu() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    arkaPlanYildizlari.forEach(yildiz => {
        if (finalModu && yildiz.hedefX !== undefined) {
            yildiz.x += (yildiz.hedefX - yildiz.x) * 0.02; // Kalp oluşumu daha ağır ve zarif
            yildiz.y += (yildiz.hedefY - yildiz.y) * 0.02;
            
            ctx.shadowBlur = 20;
            ctx.shadowColor = '#e8b4bc';
            ctx.fillStyle = '#ffffff'; 
            ctx.beginPath();
            ctx.arc(yildiz.x, yildiz.y, 2.5, 0, Math.PI * 2); 
            ctx.fill();
        } else {
            yildiz.alfa += yildiz.parlamaHizi;
            if (yildiz.alfa > 1 || yildiz.alfa < 0.2) {
                yildiz.parlamaHizi = -yildiz.parlamaHizi; 
            }

            if (yildiz.tip === 'besKollu') {
                ctx.globalAlpha = yildiz.alfa;
                mukemmelYildizCiz(ctx, yildiz.x, yildiz.y, yildiz.boyut * 3, yildiz.boyut * 1.5, true);
                ctx.globalAlpha = 1.0; 
            } else {
                ctx.shadowBlur = 15;
                ctx.shadowColor = '#d48a97';
                ctx.fillStyle = `rgba(225, 136, 150, ${yildiz.alfa})`; 
                ctx.beginPath();
                ctx.arc(yildiz.x, yildiz.y, yildiz.boyut, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    });

    if (oyunBasladi && !finalModu) {
        ctx.lineWidth = 2.5; 
        ctx.shadowBlur = 25;
        ctx.shadowColor = '#d48a97'; 
        
        for (let i = 0; i < guncelAdim; i++) {
            if (i < yildizKonumlari.length - 1) {
                const baslangic = yildizKonumlari[i];
                const bitis = yildizKonumlari[i + 1];
                
                ctx.beginPath();
                ctx.strokeStyle = 'rgba(232, 180, 188, 0.8)'; 
                ctx.moveTo(baslangic.x * canvas.width, baslangic.y * canvas.height);
                
                if (i === guncelAdim - 1) {
                    if (cizgiIlerleme < 1) cizgiIlerleme += 0.015; // Çizginin uzaması yavaşlatıldı (daha dramatik)
                    const guncelX = baslangic.x * canvas.width + (bitis.x * canvas.width - baslangic.x * canvas.width) * cizgiIlerleme;
                    const guncelY = baslangic.y * canvas.height + (bitis.y * canvas.height - baslangic.y * canvas.height) * cizgiIlerleme;
                    ctx.lineTo(guncelX, guncelY);
                } else {
                    ctx.lineTo(bitis.x * canvas.width, bitis.y * canvas.height);
                }
                ctx.stroke();
            }
        }
        
        yildizKonumlari.forEach((yildiz, indeks) => {
            if (indeks <= guncelAdim && indeks < yildizKonumlari.length) {
                const gercekX = yildiz.x * canvas.width;
                const gercekY = yildiz.y * canvas.height;
                
                ctx.beginPath();
                if (indeks === guncelAdim && aniKarti.classList.contains('gizli')) {
                    ctx.arc(gercekX, gercekY, 10 + Math.sin(Date.now() / 250) * 3, 0, Math.PI * 2);
                    ctx.fillStyle = '#ffffff';
                } else {
                    ctx.arc(gercekX, gercekY, 7, 0, Math.PI * 2);
                    ctx.fillStyle = '#d48a97';
                }
                ctx.fill();
            }
        });
    }
    
    ctx.shadowBlur = 0;
    requestAnimationFrame(animasyonDongusu);
}

animasyonDongusu();