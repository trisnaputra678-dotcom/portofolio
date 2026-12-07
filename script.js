// Menampilkan tahun secara otomatis
document.getElementById("year").textContent =
    new Date().getFullYear();

// Interaksi form kontak (masih berupa demo)
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;

    document.getElementById("formNotice").textContent =
        "Terima kasih, " + name +
        "! Form ini masih berupa demo.";

    contactForm.reset();
});