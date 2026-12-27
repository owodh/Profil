const tombol = document.getElementById("tombol");
const pesan = document.getElementById("pesan");

tombol.addEventListener("click", function () {
  if (pesan.textContent === "") {
    pesan.textContent = "Selamat Belajar.";
    tombol.textContent = "Sembunyikan";
  } else {
    pesan.textContent = "";
    tombol.textContent = "Sapa Saya";
  }
});
const tema = document.getElementById("tema");

tema.addEventListener("click", function () {
  document.body.classList.toggle("gelap");

  if (document.body.classList.contains("gelap")) {
    tema.textContent = "Mode terang";
  } else {
    tema.textContent = "Mode gelap";
  }
});
// Saat halaman dibuka, cek pilihan sebelumnya
if (localStorage.getItem("tema") === "gelap") {
  document.body.classList.add("gelap");
  tema.textContent = "Mode terang";
}

// Setiap tombol diklik, simpan pilihannya
tema.addEventListener("click", function () {
  if (document.body.classList.contains("gelap")) {
    localStorage.setItem("tema", "gelap");
  } else {
    localStorage.setItem("tema", "terang");
  }
});