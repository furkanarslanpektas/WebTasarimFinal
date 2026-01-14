document.addEventListener('DOMContentLoaded', function() {
    console.log("Script başarıyla yüklendi ve çalışıyor!"); // Kontrol için

    // --- 1. TEMA DEĞİŞTİRME (Gündüz/Gece) ---
    const themeBtn = document.getElementById('themeBtn');
    
    if (themeBtn) {
        themeBtn.addEventListener('click', function() {
            // body etiketine 'dark-theme' sınıfını ekle/çıkar
            document.body.classList.toggle('dark-theme');
            
            // Buton üzerindeki yazıyı değiştir
            if (document.body.classList.contains('dark-theme')) {
                themeBtn.innerText = '☀️ Gündüz Modu';
                themeBtn.style.backgroundColor = "#f39c12"; // Sarımtırak renk
            } else {
                themeBtn.innerText = '🌑 Gece Modu';
                themeBtn.style.backgroundColor = ""; // Eski rengine dön
            }
        });
    } else {
        console.log("HATA: themeBtn bulunamadı!");
    }

    // --- 2. AKTİVİTE LİSTESİNİ DOLDURMA (Mouse ile üzerine gelince çalışması için önce listenin dolması lazım) ---
    const activityList = document.getElementById('dynamicActivities');
    
    if (activityList) {
        // Listeye eklenecek maddeler
        const activities = [
            "Tekne Turları (Her gün 10:00)",
            "Su Altı Dalış Eğitimi",
            "Balık Tutma Yarışması",
            "Gün Batımı Fotoğrafçılığı"
        ];

        // Listeyi temizle (tekrar tekrar eklemesin)
        activityList.innerHTML = "";

        // Döngü ile maddeleri ekle
        activities.forEach(function(item) {
            let li = document.createElement('li');
            li.textContent = "⚓ " + item;
            activityList.appendChild(li);
        });
    } else {
        console.log("HATA: dynamicActivities listesi bulunamadı!");
    }

    // --- 3. BEĞEN BUTONU ---
    const likeBtn = document.getElementById('likeBtn');
    const likeCountSpan = document.getElementById('likeCount');
    let count = 0;

    if (likeBtn) {
        likeBtn.addEventListener('click', function() {
            count++;
            likeCountSpan.innerText = count;
            likeBtn.innerText = "❤️ Beğendin!";
            setTimeout(() => { likeBtn.innerText = "👍 Beğen"; }, 500);
        });
    }document.addEventListener('DOMContentLoaded', function() {
    
    // 1. TEMA AYARLARI
    const themeBtn = document.getElementById('themeBtn');
    if (themeBtn) {
        themeBtn.addEventListener('click', function() {
            document.body.classList.toggle('dark-theme');
            if (document.body.classList.contains('dark-theme')) {
                themeBtn.textContent = '☀️ Gündüz Modu';
            } else {
                themeBtn.textContent = '🌑 Gece Modu';
            }
        });
    }

    // 2. DETAYLI AKTİVİTE LİSTESİ (Önemli Kısım Burası)
    const activityList = document.getElementById('dynamicActivities');
    
    if (activityList) {
        // Detayları buraya yazıyoruz
        const activities = [
            { title: "Tekne Turları", detail: "Süre: 3 Saat - Yemekli ve Müzikli" },
            { title: "Su Altı Dalış", detail: "Eğitmen eşliğinde 5 metreye dalış." },
            { title: "Balık Tutma", detail: "Olta takımı bizden, balıklar sizden!" },
            { title: "Gün Batımı", detail: "En güzel fotoğraflar için teras keyfi." }
        ];

        activityList.innerHTML = ""; // Listeyi temizle

        activities.forEach(function(item) {
            let li = document.createElement('li');
            // Hem başlığı hem detayı HTML olarak ekliyoruz
            li.innerHTML = `
                <strong>⚓ ${item.title}</strong>
                <div class="activity-detail">${item.detail}</div>
            `;
            activityList.appendChild(li);
        });
    }

    // 3. RESİM BÜYÜTME
    const mainImg = document.getElementById('mainImage');
    if (mainImg) {
        mainImg.addEventListener('click', function() {
            mainImg.classList.toggle('img-zoomed');
        });
    }
});
});