// Ambil tombol
const toTopBtn = document.getElementById("toTopBtn");

// Ketika discroll
window.onscroll = function() {
  let scrollPos = document.body.scrollTop || document.documentElement.scrollTop;
  if (scrollPos > 500) {
    toTopBtn.style.display = "block";
  } else {
    toTopBtn.style.display = "none";
  }
};

// Ketika tombol diklik
toTopBtn.addEventListener("click", function() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
