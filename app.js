// --- Sabit Renkler (Tam Kapsam) ---
const COLORS = [
    {name: "White", hex: "#ffffff"},
    {name: "Gold Yellow", hex: "#d4af37"},
    {name: "Red", hex: "#e53935"},
    {name: "Cyan", hex: "#00bcd4"},
    {name: "Magenta", hex: "#e91e63"},
    {name: "Yellow", hex: "#ffeb3b"},
    {name: "Brown", hex: "#5d4037"},
    {name: "Black", hex: "#000000"},
    {name: "Matlak", hex: "#cfe3ff"},
    {name: "KLEY", hex: "#f7a800"}
];


document.addEventListener("DOMContentLoaded", function(){

    // 🎨 Renk menüsü oluşturma
    const colorMenu = document.getElementById("colorMenu");
    COLORS.forEach((c, i) => {
        const opt = document.createElement("div");
        opt.className = "color-option";
        opt.dataset.colorIndex = i;
        opt.innerHTML = `<div class="color-swatch" style="background:${c.hex}"></div><div>${c.name}</div>`;
        colorMenu.appendChild(opt);
    });


    // 🎨 Renk Kutuları Etkileşimleri
    const boxes = Array.from(document.querySelectorAll(".color-box"));
    let activeBox = null;

    boxes.forEach(box => {
        box.addEventListener("click", (e) => {
            e.stopPropagation();
            const rect = box.getBoundingClientRect();
            // Menü konumlandırma
            colorMenu.style.left = `${rect.left + rect.width / 2 - 110}px`; 
            colorMenu.style.top = `${rect.bottom + 8}px`;
            colorMenu.classList.remove("hidden");
            activeBox = box;
        });
        // Klavye Erişimi
        box.setAttribute("tabindex","0");
        box.addEventListener("keydown", (ev) => {
            if(ev.key === "Enter" || ev.key === " ") { box.click(); ev.preventDefault(); }
        });
    });

    // 🎨 Renk Seçimi
    colorMenu.addEventListener("click", function(e){
        const opt = e.target.closest(".color-option");
        if(!opt || !activeBox) return;
        const idx = Number(opt.dataset.colorIndex);
        const color = COLORS[idx];
        activeBox.style.background = color.hex;
        activeBox.querySelector(".color-name").textContent = color.name;
        activeBox.querySelector(".color-name").style.background = 
            color.hex === "#ffffff" ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.18)";
        colorMenu.classList.add("hidden");
        activeBox = null;
    });

    // Dışarı tıklayınca menüyü kapat
    document.addEventListener("click", () => {
        colorMenu.classList.add("hidden");
        activeBox = null;
    });


    // -----------------------------
    // 📏 Ölçü Alanları ve Metin Güncelleme (Statik Görsel, Dinamik Metin)
    // -----------------------------
    const photocellLeft = document.getElementById("photocellLeft");
    const reelWidthLeft = document.getElementById("reelWidthLeft");
    const reelHeightLeft = document.getElementById("reelHeightLeft");
    const photocellText = document.getElementById("photocellText");
    const reelWidthText = document.getElementById("reelWidthText");
    const heightText = document.getElementById("heightText");

    const miniShape = document.getElementById("miniShape");
    
    // Ok ve Etiketleri ekle (CSS ile konumları sabit)
    const hArrow = document.createElement("div");
    const vArrow = document.createElement("div");
    const hLabel = document.createElement("span");
    const vLabel = document.createElement("span");
    hArrow.className = "arrow horizontal-arrow";
    vArrow.className = "arrow vertical-arrow";
    hLabel.className = "arrow-label h-label";
    vLabel.className = "arrow-label v-label";
    miniShape.appendChild(hArrow);
    miniShape.appendChild(vArrow);
    miniShape.appendChild(hLabel);
    miniShape.appendChild(vLabel);


    function updateTechnicalView(){
        const photocellVal = Number(photocellLeft.value) || 72;
        const reelWidthVal = Number(reelWidthLeft.value) || 100;
        const reelHeightVal = Number(reelHeightLeft.value) || 300;
        const heightVal = Math.round(reelWidthVal * 3);

        // Metin içeriklerini güncelle
        photocellText.textContent = `Photocell: ${photocellVal} mm`;
        reelWidthText.textContent = `Reel Width: ${reelWidthVal} mm`;
        heightText.textContent = `Height: ${reelHeightVal} mm`;
        
        // Mini şekil üzerindeki etiketleri güncelle
        hLabel.textContent = `${reelWidthVal} mm`; 
        vLabel.textContent = `${reelHeightVal} mm`; 
    }

    [photocellLeft, reelWidthLeft, reelHeightLeft].forEach(el => el.addEventListener("input", updateTechnicalView));
    updateTechnicalView();


    // Versiyon değişimi
    const vButtons = document.querySelectorAll(".v-btn");
    const techImage = document.getElementById("techImage");
    vButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            techImage.src = btn.dataset.src;
            vButtons.forEach(b => b.classList.remove('active-v'));
            btn.classList.add('active-v');
        });
    });
    // İlk butonu varsayılan olarak aktif yap
    document.querySelector('.v-btn').classList.add('active-v');


    // -----------------------------
    // 🖨️ Aksiyon Butonları
    // -----------------------------
    document.getElementById('exportPdfBtn').addEventListener('click', function() {
        alert('PDF dışa aktarma işlevi tetiklendi. (Gerçek işlev için harici kütüphane gerekir)');
    });

    document.getElementById('printBtn').addEventListener('click', function() {
        window.print();
    });

});