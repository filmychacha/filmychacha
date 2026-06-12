// FilmyChacha - Main Logic Engine

// 1. Website khulte hi automatic saari latest movies screen par dikhane ka function
function displayMovies(moviesList) {
    const container = document.getElementById("moviesContainer");
    container.innerHTML = ""; // Pehle purana data saaf karein

    // Agar koi movie nahi mili toh error message dikhayein
    if (moviesList.length === 0) {
        container.innerHTML = `<div class="no-results">Arre beta! Chacha ko aisi koi movie nahi mili. Kuch aur search karke dekho!</div>`;
        return;
    }

    // Ek-ek karke saari movies ka card banayein
    moviesList.forEach(movie => {
        const movieCard = `
            <div class="movie-card">
                <img src="${movie.image}" alt="${movie.title}" class="movie-poster">
                <div class="movie-info">
                    <div>
                        <div class="movie-title">${movie.title} (${movie.year})</div>
                        <div class="movie-meta">
                            Language: <span>${movie.language}</span><br>
                            Size: <span>${movie.size}</span>
                        </div>
                    </div>
                    <a href="${movie.downloadLink}" class="download-btn" target="_blank">Download Now</a>
                </div>
            </div>
        `;
        container.innerHTML += movieCard;
    });
}

// 2. Smart Search Function (Naam aur Optional Year dono ke liye)
function filterMovies() {
    const nameInput = document.getElementById("searchName").value.toLowerCase().trim();
    const yearInput = document.getElementById("searchYear").value.trim();
    const displayTitle = document.getElementById("displayTitle");

    // Filter karne ka logic
    const filtered = moviesData.filter(movie => {
        // Naam match ho raha hai ya nahi check karein
        const matchesName = movie.title.toLowerCase().includes(nameInput);
        
        // Agar user ne year dala hai toh year bhi check karein, nahi toh sirf naam se kaam chalayein
        const matchesYear = yearInput === "" || movie.year === yearInput;

        return matchesName && matchesYear;
    });

    // Heading badlein jab user search kare
    if (nameInput !== "" || yearInput !== "") {
        displayTitle.innerText = "Search Results (Chacha ki Khoj)";
    } else {
        displayTitle.innerText = "Latest Uploaded Movies";
    }

    // Filtered movies ko screen par dikhayein
    displayMovies(filtered);
}

// 3. Jaise hi website open ho, automatic saari movies load ho jayein
window.onload = function() {
    displayMovies(moviesData);
};