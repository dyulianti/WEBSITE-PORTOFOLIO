function showHome() {
  hideAllSections();
  document.getElementById("home-section").style.display = "block";
}

function showAbout() {
  hideAllSections();
  document.getElementById("about-section").style.display = "block";
}

function showTasks() {
  hideAllSections();
  document.getElementById("report-section").style.display = "block";
}

function hideAllSections() {
  document.getElementById("home-section").style.display = "none";
  document.getElementById("about-section").style.display = "none";
  document.getElementById("report-section").style.display = "none";
}

// Toggle menu untuk mobile
document.querySelector(".hamburg").addEventListener("click", () => {
  document.querySelector(".links").classList.toggle("active");
});

// Inisialisasi AOS (animasi scroll)
AOS.init();

// Efek mesin ketik untuk teks “Pendidikan Teknologi Informasi”
const textPTI = "Pendidikan Teknologi Informasi";
let iPTI = 0;

function ketikPTI() {
  if (iPTI < textPTI.length) {
    document.getElementById("typewriter-pti").innerHTML += textPTI.charAt(iPTI);
    iPTI++;
    setTimeout(ketikPTI, 100); // kecepatan ketik (ms)
  }
}

window.onload = ketikPTI;
