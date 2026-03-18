const movies = [
  {
    title: "Avengers Endgame",
    img: "advenger.jpg",
    trailer: "https://www.youtube.com/embed/TcMBFSGVi1c"
  },
  {
    title: "Avatar",
    img: "avatar.jpg",
    trailer: "https://www.youtube.com/embed/5PSNL1qE6VY"
  },
  {
    title: "Inception",
    img: "inception.jpg",
    trailer: "https://www.youtube.com/embed/YoHD9XEInc0"
  },
  {
    title: "Interstellar",
    img: "installer.jpg",
    trailer: "https://www.youtube.com/embed/zSWdZVtXT7E"
  }
];

const container = document.getElementById("movies");

movies.forEach((movie, index) => {

  const div = document.createElement("div");
  div.className = "movie";

  let starsHTML = "";
  for (let i = 1; i <= 5; i++) {
    starsHTML += `<span class="star" onclick="rate(${index}, ${i})">★</span>`;
  }

  div.innerHTML = `
    <img src="${movie.img}">
    <div class="content">
      <h3>${movie.title}</h3>
      <div class="stars" id="stars-${index}">
        ${starsHTML}
      </div>
      <button onclick="playTrailer('${movie.trailer}')">▶ Watch Trailer</button>
    </div>
  `;

  container.appendChild(div);

  loadRating(index);
});

/* RATING SYSTEM */
function rate(i, rating) {
  localStorage.setItem("rating-" + i, rating);
  updateStars(i, rating);
}

function loadRating(i) {
  const saved = localStorage.getItem("rating-" + i);
  if (saved) updateStars(i, saved);
}

function updateStars(i, rating) {
  const stars = document.querySelectorAll(`#stars-${i} .star`);
  stars.forEach((s, index) => {
    s.classList.toggle("active", index < rating);
  });
}

/* VIDEO MODAL */
function playTrailer(url) {
  document.getElementById("modal").style.display = "flex";
  document.getElementById("video").src = url;
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
  document.getElementById("video").src = "";
}
