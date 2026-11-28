const modal = document.getElementById('modalDetail');

function bukaDetail(judul, harga, gambar, deskripsi) {
  document.getElementById('modalJudul').innerText = judul;
  document.getElementById('modalHarga').innerText = harga;
  document.getElementById('modalImg').src = gambar;
  document.getElementById('modalDeskripsi').innerText = deskripsi;

  const nomorWA = "6289671301299";
  const pesan = encodeURIComponent(`Halo, saya tertarik dengan produk *${judul}* (${harga}). Bisa minta info lebih lanjut?`);
  document.getElementById('btnOrder').href = `https://wa.me/${nomorWA}?text=${pesan}`;

  modal.style.display = 'flex';
}

function tutupDetail() {
  modal.style.display = 'none';
}

// Tutup pop-up jika area gelap
window.onclick = function(event) {
  if (event.target === modal) {
    tutupDetail();
  }
}

// Fungsi otomatis update teks warna & titik saat gambar digeser
function updateWarnaAktif(sliderElement) {
    const scrollLeft = sliderElement.scrollLeft;
    const lebarKartu = sliderElement.clientWidth;
    const indexAktif = Math.round(scrollLeft / lebarKartu);

    const card = sliderElement.closest('.produk-card');
    const gambarList = sliderElement.querySelectorAll('img');
    const dots = card.querySelectorAll('.dot');
    const labelTeks = card.querySelector('.label-warna strong');

    if (gambarList[indexAktif]) {
        // Update nama warna
        labelTeks.textContent = gambarList[indexAktif].getAttribute('data-warna');

        // Update titik warna aktif
        dots.forEach((dot, idx) => {
            dot.classList.toggle('active', idx === indexAktif);
        });
    }
}

// Fungsi menggeser gambar saat titik warna diklik
function geserKeSlide(dotElement, index) {
    const card = dotElement.closest('.produk-card');
    const slider = card.querySelector('.slider-wrapper');
    const lebarKartu = slider.clientWidth;

    slider.scrollTo({
        left: lebarKartu * index,
        behavior: 'smooth'
    });
}

// Fungsi membuka popup detail sesuai warna yang sedang dipilih pada slider
function bukaDetailSlide(elemen) {
    const card = elemen.closest('.produk-card');
    const warnaAktif = card.querySelector('.label-warna strong').textContent;
    const imgAktif = card.querySelector(`img[data-warna="${warnaAktif}"]`).getAttribute('src');

    bukaDetail(
        'Lemari set mejarias (' + warnaAktif + ')',
        'Rp 6.700.000',
        imgAktif,
        'Penjelasan lengkap mengenai bahan multiplek HPL dan pilihan warna ' + warnaAktif + '.'
    );
}