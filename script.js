
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// Membuka dan menutup menu
menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("active");
});

// Menutup menu setelah link diklik
const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("active");
    });
});

// Tahun otomatis
document.getElementById("year").textContent =
    new Date().getFullYear();


// FORM HUBUNGI SEKOLAH

document.getElementById("contactForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const nama = document.getElementById("nama").value;
    const nomor = document.getElementById("nomor").value;
    const keperluan = document.getElementById("keperluan").value;
    const pesan = document.getElementById("pesan").value;

    // GANTI DENGAN NOMOR WHATSAPP RESMI SEKOLAH
    const nomorSekolah = "6281234567890";

    const isiPesan =
        "Halo SMK Perintis 29 01 Semarang.%0A%0A" +
        "Nama: " + encodeURIComponent(nama) + "%0A" +
        "Nomor WhatsApp: " + encodeURIComponent(nomor) + "%0A" +
        "Keperluan: " + encodeURIComponent(keperluan) + "%0A" +
        "Pertanyaan: " + encodeURIComponent(pesan);

    const url =
        "https://wa.me/" + nomorSekolah +
        "?text=" + isiPesan;

    window.open(url, "_blank");

});


// FORM INFORMASI DAN KOMUNIKASI
document.getElementById("formInformasi")
.addEventListener("submit", function(event) {
    event.preventDefault();

    const nama = document.getElementById("ikNama").value;
    const email = document.getElementById("ikEmail").value;
    const subjek = document.getElementById("ikSubjek").value;
    const pesan = document.getElementById("ikPesan").value;

    // Ganti dengan nomor WhatsApp resmi sekolah
    const nomorSekolah = "628XXXXXXXXXX";

    const isiPesan =
        "Halo SMK Perintis 29-01 Semarang.%0A%0A" +
        "Nama: " + encodeURIComponent(nama) + "%0A" +
        "Email: " + encodeURIComponent(email) + "%0A" +
        "Subjek: " + encodeURIComponent(subjek) + "%0A" +
        "Pesan: " + encodeURIComponent(pesan);

    const url = "https://wa.me/" + nomorSekolah +
                "?text=" + isiPesan;

    window.open(url, "_blank");
});
