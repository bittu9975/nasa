const apiKey = "hBZgcYvxblNb5hPSkamRQgfgXd16b9qd7GeCd2Q3";

// Run on page load
document.addEventListener("DOMContentLoaded", () => {
    getCurrentImageOfTheDay();
    addSearchToHistory();
});

// Form submit
document.getElementById("search-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const date = document.getElementById("search-input").value;
    if (!date) return;
    getImageOfTheDay(date);
});

// Fetch current image
function getCurrentImageOfTheDay() {
    const currentDate = new Date().toISOString().split("T")[0];
    fetchImage(currentDate);
}

// Fetch image by date
function getImageOfTheDay(date) {
    if (!date) return;

    fetchImage(date);
    saveSearch(date);
    addSearchToHistory();
}

// Common fetch function
function fetchImage(date) {
    const url = `https://api.nasa.gov/planetary/apod?date=${date}&api_key=${apiKey}`;

    fetch(url)
        .then((response) => {
            if (!response.ok) {
                throw new Error("Unable to fetch NASA data.");
            }
            return response.json();
        })
        .then((data) => {
            displayImage(data);
        })
        .catch((error) => {
            document.getElementById("current-image-container").innerHTML =
                `<p class="error">${error.message}</p>`;
        });
}

// Display image
function displayImage(data) {
    const container = document.getElementById("current-image-container");

    container.innerHTML = `
        <h2>${data.title}</h2>
        <p>${data.date}</p>
        ${data.media_type === "image"
            ? `<img src="${data.url}" alt="${data.title}" />`
            : `<iframe src="${data.url}" frameborder="0"></iframe>`}
        <p>${data.explanation}</p>
    `;
}

// Save search to localStorage
function saveSearch(date) {
    let searches = JSON.parse(localStorage.getItem("searches")) || [];

    if (!searches.includes(date)) {
        searches.push(date);
        localStorage.setItem("searches", JSON.stringify(searches));
    }
}

// Add history to UI
function addSearchToHistory() {
    const historyList = document.getElementById("search-history");
    historyList.innerHTML = "";

    const searches = JSON.parse(localStorage.getItem("searches")) || [];

     searches
        .slice()
        .reverse()
        .forEach((date) => {
            const li = document.createElement("li");

            li.textContent = date;

            li.addEventListener("click", () => {
                fetchImage(date);
            });

            historyList.appendChild(li);
        });
}