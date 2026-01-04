const movies = [
  {
    title: "Inception",
    // rating: 9,
    watched: true,
    poster: "img/inception.jpg"
  },
  {
    title: "Interstellar",
    rating: 10,
    watched: true,
    poster: "img/interstelar.jpg"
  },
  {
    title: "Titanic",
    rating: 8,
    watched: false,
    poster: "img/Titanic.jpg"
  },
  {
    title: "Avengers end game",
    rating: 9,
    watched: true,
    poster: "img/avengers.jpg"
  },
  {
    title: "Avengers doomsday",
    rating: 9.1,
    watched: false,
    poster: "img/avengers doomsday.jpg"
  },
  {
    title: "Avengers infinity war",
    rating: 8.7,
    watched: true,
    poster: "img/avengers infinity.jpg"
  }
];

// DOM selection
const searchBar = document.getElementById('search-bar');
const searchBtn = document.querySelector('.search button');
const container = document.getElementById('movieContainer');
const summaryBox = document.getElementById('summary');

// functions
function renderMovies(data) {
  container.innerHTML = '';
  data.forEach(movie => {
    const card = document.createElement('div');
    card.className = 'card';

    card.innerHTML =`
    <img src="${movie.poster}" alt="">
    <p>${movie.title}</p>
    <p>⭐ ${movie.rating}</p>
    `;

    container.appendChild(card);
  })
};

function processMovies(data) {
  // hanya mengambil movie yang terapat rating dan yang pernah di tonton
  const movieRating = data.filter(movie => movie.rating && movie.watched);

  // sort berdasarkan rating tertinggi
  const highestRating = [...movieRating].sort((a,b) => b.rating - a.rating);

  // tampilkan dengan format yang di inginkan 
  const summary = highestRating.reduce((acc, curr, index) => {
    acc.totalWatched++;
    acc.totalRating += curr.rating;
    if (index === 0) acc.bestMovie = curr.title;
    return acc
  }, {
    totalWatched : 0,
    totalRating : 0,
    bestMovie : ''
  });
  // menambahkan properti baru (average)
  summary.average = (summary.totalRating / summary.totalWatched).toFixed(2);
  summaryBox.innerHTML = `
  <h3>rangkuman</h3>
  <p>rata-rata rating : ${summary.average}</p>
  <p>film terbaik : ${summary.bestMovie}</p>
  `;

  // menampilkan ke kontainer berdasarkan rating tertinggi
  renderMovies(highestRating)
};

searchBtn.addEventListener('click', function() {
  const keyword =searchBar.value.toLowerCase();
  
  const filtered = movies.filter(movie =>
    // mencocokkan value dari keyword user (includes) 
    movie.title.toLowerCase().includes(keyword)
  );
  processMovies(filtered)
})


processMovies(movies)