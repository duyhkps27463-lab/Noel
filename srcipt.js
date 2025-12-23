const card = document.getElementById("card");
const openBtn = document.getElementById("openBtn");
const lines = document.querySelectorAll(".line");
const letter = document.getElementById("letter");
const gallery = document.getElementById("gallery");
const music = document.getElementById("noelMusic");

/* OPEN CARD */
openBtn.onclick = () => {
  card.classList.add("open");
  music.play();

  lines.forEach((line, i) => {
    setTimeout(() => line.classList.add("show"), i * 700);
  });

  setTimeout(() => {
    lines.forEach((line) => line.classList.add("fade-snow"));
  }, 8000);

  setTimeout(() => {
    letter.style.display = "none";
    gallery.classList.add("show");
  }, 10000);
};

/* SNOW GENERATOR */
const snowBox = document.querySelector(".snow");
for (let i = 0; i < 40; i++) {
  const s = document.createElement("span");
  s.style.left = Math.random() * 100 + "vw";
  s.style.animationDuration = Math.random() * 6 + 6 + "s";
  s.style.animationDelay = Math.random() * 10 + "s";
  snowBox.appendChild(s);
}
