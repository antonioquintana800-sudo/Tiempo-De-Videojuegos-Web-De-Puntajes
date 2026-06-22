const games = [
    {
        id: "ocarina",
        title: "The Legend of Zelda: Ocarina of Time",
        platforms: ["Nintendo 64"],
        genre: "Aventura / RPG",
        year: 1998,
        score: 100,
        userScore: 100,
        image: "Images/Ocarina Of Time.jpg"
    },
    {
        id: "rdr2",
        title: "Red Dead Redemption 2",
        platforms: ["PlayStation 4", "PC", "Xbox One", "Xbox Series S/X" , "PlayStation 5"],
        genre: "Acción / Aventura",
        year: 2018,
        score: 95,
        userScore: 91,
        image: "Images/caballatio.avif"
    },
    {
        id: "tlou2",
        title: "The Last of Us Part II",
        platforms: ["PlayStation 4" , "PC" , "PlayStation 5"],
        genre: "Acción  / Aventura",
        year: 2020,
        score: 93,
        userScore: 85,
        image: "Images/w48z6bzefZPrRcJHc7L8SO66.avif"
    },
    {
        id: "mario-odyssey",
        title: "Super Mario Odyssey",
        platforms: ["Nintendo Switch"],
        genre: "Plataformas",
        year:2017,
        score: 92,
        userScore: 92,
        image: "Images/Super_Mario_Odyssey_29_29.webp"
    },
    {
        id: "baldurs-gate-3",
        title: "Baldur's Gate 3",
        platforms: ["PC" , "PlayStation 5", "Xbox Series S/X"],
        genre: "RPG",
        year:2023,
        score: 96,
        userScore: 93,
        image: "Images/new-game-cover-from-larians-website-v0-m2lmw222h0ka1.webp"
    },
    {
        id: "halo-infinite",
        title: "Halo Infinite",
        platforms: ["Xbox Series S/X" , "Xbox One" , "PC"],
        genre: "Shooter",
        year:2021,
        score: 87,
        userScore: 78,
        image: "Images/HaloInfinite_CampaignKeyArt_CLEAN_1920x1080.jpg"
    },
    {
        id: "sonic-frontiers",
        title: "Sonic Frontiers",
        platforms: ["Nintendo Switch" , "PlayStation 4" , "PC", "PlayStation 5", "Xbox One", "Xbox Series S/X,"], 
        genre: "Plataformas / Aventura",
        year:2022,
        score: 84,
        userScore: 74,
        image: "Images/SonicFrontiersCoverArt.jpg"
    },
    {
        id: "arkham-city",
        title: "Batman: Arkham City",
        platforms: ["PlayStation 3" , "Xbox 360" , "PC"],
        genre: "Acción / Aventura",
        year:2011,
        score: 95,
        userScore: 90,
        image: "Images/Batman_Arkham_City_Game_Cover.jpg"
    },
    {
    id: "resident-evil-4-original",
    title: "Resident Evil 4 ",
    platforms: [
        "Nintendo GameCube",
        "PlayStation 2",
        "PC",
        "Wii",
        
    ],
    genre: "Aventura / Acción",
    year: 2005,
    score: 96,
    userScore: 96,
    image: "Images/s-l1200.jpg"
},
{
    id: "half-life",
    title: "Half-Life",
    platforms: ["PC"],
    genre: "FPS",
    year: 1998,
    score: 97,
    userScore: 97,
    image: "Images/Half-Life_Cover_Art.jpg"
},
{
    id: "super-metroid",
    title: "Super Metroid",
    platforms: ["Super Nintendo"],
    genre: "Acción / Aventura",
    year: 1994,
    score: 97,
    userScore: 97,
    image: "Images/official-super-metroid-cover-artwork-from-nintendo-of-uk-v0-uk64xazup0e01.webp"
},
{
    id: "metal-gear-solid",
    title: "Metal Gear Solid",
    platforms: ["PlayStation", "PC"],
    genre: "Sigilo / Acción",
    year: 1998,
    score: 95,
    userScore: 95,
    image: "Images/snake.avif"
},
{
    id: "resident-evil-requiem",
    title: "Resident Evil Requiem",
    platforms: [
        "PlayStation 5",
        "Xbox Series S/X",
        "PC",
        "Nintendo Switch 2"
    ],
    genre: "Survival Horror/Acción",
    year: 2026,
    score: 90,
    userScore: 90,
    image: "Images/capcom-updates-the-cover-of-resident-evil-requiem-in-the-ps-v0-q3gon2ywq66g1.webp"
},
{
    id: "silent-hill",
    title: "Silent Hill",
    platforms: ["PlayStation"],
    genre: "Survival Horror",
    year: 1999,
    score: 93,
    userScore: 93,
    image: "Images/SH1Boxart.webp"
},
{
    id: "superman-64",
    title: "Superman 64",
    platforms: ["Nintendo 64"],
    genre: "Acción / Aventura",
    year: 1999,
    score: 25,
    userScore: 10,
    image: "Images/superman64-1649369538183.jpg"
},
{
    id: "final-fantasy-vii",
    title: "Final Fantasy VII",
    platforms: [
        "PlayStation",
        "PC",
        
    ],
    genre: "RPG",
    year: 1997,
    score: 95,
    userScore: 95,
    image: "Images/cloud.png"
}
];
const gameDetails = {
    ocarina: {
        description: "Link, un joven del Bosque Kokiri, emprende una aventura por Hyrule para detener a Ganondorf y proteger la Trifuerza.",
        videoUrl: "https://youtu.be/pF7p9hruSeY?si=hqlCRZ0Fek9HWS0N"
    },
    rdr2: {
        description: "En 1899, Arthur Morgan y la banda de Van der Linde luchan por sobrevivir mientras el Viejo Oeste desaparece y la ley los persigue.",
        videoUrl: "https://youtu.be/eaW0tYpxyp0?si=MFZpDDsLwtB0eOm5"
    },
    tlou2: {
        description: "Cinco años después de su viaje con Joel, Ellie inicia una peligrosa travesía marcada por la pérdida, la violencia y la búsqueda de venganza.",
        videoUrl: "https://youtu.be/vhII1qlcZ4E?si=uhU1cVmuM0Kx2Bd1"
    },
    "mario-odyssey": {
        description: "Bowser intenta casarse con Peach. Mario y su nuevo compañero Cappy recorren distintos reinos para detener la boda.",
        videoUrl: "https://youtu.be/5kcdRBHM7kM?si=PQ2tgAmdauGGg549"
    },
    "baldurs-gate-3": {
        description: "Un grupo de aventureros infectados por un parásito misterioso busca una cura mientras decide el destino de los Reinos Olvidados.",
        videoUrl: "https://youtu.be/1T22wNvoNiU?si=2WZh40urZokVlvmp"
    },
    "halo-infinite": {
        description: "Master Chief llega al misterioso anillo Zeta Halo para enfrentar a los Desterrados y descubrir qué ocurrió con las fuerzas de la UNSC.",
        videoUrl: "https://youtu.be/PyMlV5_HRWk?si=GIUsDwV1IjjHdTb4"
    },
    "sonic-frontiers": {
        description: "Sonic explora las islas Starfall, repletas de ruinas antiguas y tecnología desconocida, para rescatar a sus amigos y descubrir sus secretos.",
        videoUrl: "https://youtu.be/kCaAos6FeV0?si=6p6cm0RlnGIngGYP"
    },
    "arkham-city": {
        description: "Bruce Wayne es encerrado en Arkham City, una gigantesca prisión dentro de Gotham, y debe descubrir el plan oculto de Hugo Strange.",
        videoUrl: "https://youtu.be/MlX--IPxTRU?si=a7z3wFduimohU8cp"
    },
    "resident-evil-4-original": {
        description: "Leon S. Kennedy viaja a una zona rural de Europa para rescatar a Ashley Graham, la hija del presidente, de una secta y sus infectados.",
        videoUrl: "https://youtu.be/FBZqcVXeTFc?si=Nge0WcC6V-fLZmfh"
    },
    "half-life": {
        description: "El científico Gordon Freeman queda atrapado en el complejo Black Mesa después de un experimento que abre una brecha hacia otra dimensión.",
        videoUrl: "https://youtu.be/gD_4JLIdpkk?si=B8QAOPnvTdVb-_sE"
    },
    "super-metroid": {
        description: "Samus Aran persigue a Ridley hasta el planeta Zebes después de que los Piratas Espaciales roban al último Metroid conocido.",
        videoUrl: "https://youtu.be/RNG3jjItld4?si=aBokn_U4H17k7bwM"
    },
    "metal-gear-solid": {
        description: "Solid Snake se infiltra en la base de Shadow Moses para detener a FOXHOUND, un grupo terrorista que amenaza al mundo con un arma nuclear.",
        videoUrl: "https://youtu.be/z7fhvnjo-Hs?si=rk9k4bHJk8-JwZ83"
    },
    "resident-evil-requiem": {
        description: "Grace Ashcroft, analista de inteligencia del FBI, investiga una serie de muertes vinculadas a un hotel abandonado y al asesinato de su madre.",
        videoUrl: "https://youtu.be/fXVy4mALHLY?si=C8uZaULr8QEVInxp"
    },
    "silent-hill": {
        description: "Harry Mason busca a su hija Cheryl en Silent Hill, un pueblo cubierto por niebla donde se enfrenta a criaturas y fenómenos inexplicables.",
        videoUrl: "https://youtu.be/fwan7k3nOzg?si=xDXwbyQ2KfYozjZX"
    },
    "superman-64": {
        description: "Lex Luthor atrapa a Superman dentro de una versión virtual de Metrópolis y lo obliga a superar pruebas para salvar a sus amigos.",
        videoUrl: "https://youtu.be/2ssdSSqhL_M?si=Mr_O3SSGHdQ5D6UX"
    },
    "final-fantasy-vii": {
        description: "Cloud Strife, un ex-SOLDIER convertido en mercenario, se une a Avalanche para luchar contra Shinra y evitar una amenaza que pone al planeta en peligro.",
        videoUrl: "https://youtu.be/2-Q8ZKZAHOI?si=V1uvrfh3Eci6c4_R"
    }
};

games.forEach((game) => {
    const details = gameDetails[game.id];

    game.description =
        details?.description || "Descripción todavía no disponible.";

    game.videoUrl =
        details?.videoUrl || "";
});

const gamesContainer = document.getElementById("gamesContainer");
const searchInput = document.getElementById("searchInput");
const platformFilter = document.getElementById("platformFilter");
const sortFilter = document.getElementById("sortFilter");
const gameCount = document.getElementById("gameCount");
const pagination = document.getElementById("pagination");

const GAMES_PER_PAGE = 8;
let currentPage = 1;

const eligibilityModal = document.getElementById("eligibilityModal");
const ratingModal = document.getElementById("ratingModal");

const selectedGameName = document.getElementById("selectedGameName");
const ratingGameTitle = document.getElementById("ratingGameTitle");

const eligibilityChoices = document.getElementById("eligibilityChoices");
const eligibilityMessage = document.getElementById("eligibilityMessage");
const ratingMessage = document.getElementById("ratingMessage");
const ratingForm = document.getElementById("ratingForm");
const authModal = document.getElementById("authModal");
const openAuthModalButton = document.getElementById("openAuthModal");
const closeAuthModalButton = document.getElementById("closeAuthModal");
const logoutButton = document.getElementById("logoutButton");
const currentUserText = document.getElementById("currentUserText");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const loginMessage = document.getElementById("loginMessage");
const registerMessage = document.getElementById("registerMessage");

const showLoginButton = document.getElementById("showLogin");
const showRegisterButton = document.getElementById("showRegister");

const USERS_STORAGE_KEY = "tiempoDeVideojuegosUsers";
const CURRENT_USER_STORAGE_KEY = "tiempoDeVideojuegosCurrentUser";
const reviewsModal = document.getElementById("reviewsModal");
const reviewsGameTitle = document.getElementById("reviewsGameTitle");
const reviewsCount = document.getElementById("reviewsCount");
const reviewsContainer = document.getElementById("reviewsContainer");

const REVIEWS_STORAGE_KEY = "tiempoDeVideojuegosReviews";
const playedPlatform = document.getElementById("playedPlatform");
const playedYear = document.getElementById("playedYear");

let selectedGame = null;

function getScoreClass(score) {
    if (score >= 80) {
        return "score-high";
    }

    if (score >= 70) {
        return "score-medium";
    }

    return "score-low";
}

function openModal(modal) {
    modal.classList.add("is-visible");
    modal.setAttribute("aria-hidden", "false");
}

function closeModal(modal) {
    modal.classList.remove("is-visible");
    modal.setAttribute("aria-hidden", "true");
}
function getYouTubeEmbedUrl(url) {
    if (!url) {
        return "";
    }

    try {
        const urlObject = new URL(url);

        if (urlObject.hostname.includes("youtu.be")) {
            const videoId = urlObject.pathname.split("/").filter(Boolean)[0];

            return videoId
                ? `https://www.youtube-nocookie.com/embed/${videoId}`
                : "";
        }

        if (urlObject.pathname.includes("/embed/")) {
            return url;
        }

        const videoId = urlObject.searchParams.get("v");

        return videoId
            ? `https://www.youtube-nocookie.com/embed/${videoId}`
            : "";

    } catch (error) {
        return "";
    }
}

function getReviews() {
    const savedReviews = localStorage.getItem(REVIEWS_STORAGE_KEY);

    if (!savedReviews) {
        return [];
    }

    try {
        const reviews = JSON.parse(savedReviews);

        return Array.isArray(reviews) ? reviews : [];

    } catch (error) {
        return [];
    }
}

function saveReviews(reviews) {
    localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
}

function getReviewsForGame(gameId) {
    return getReviews().filter((review) => review.gameId === gameId);
}

function formatReviewDate(date) {
    return new Date(date).toLocaleDateString("es-AR", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

function openReviewsModal(game) {
    const reviews = getReviewsForGame(game.id)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    reviewsGameTitle.textContent = `Reviews: ${game.title}`;

    reviewsCount.textContent =
        reviews.length === 1
            ? "1 review publicada"
            : `${reviews.length} reviews publicadas`;

    reviewsContainer.innerHTML = "";

    if (reviews.length === 0) {
        reviewsContainer.innerHTML = `
            <div class="no-reviews">
                Todavía no hay reviews para este juego.
            </div>
        `;

        openModal(reviewsModal);
        return;
    }

    reviews.forEach((review) => {
        const reviewCard = document.createElement("article");
        reviewCard.classList.add("review-card");

        const reviewHeader = document.createElement("div");
        reviewHeader.classList.add("review-header");

        const reviewInfo = document.createElement("div");

        const author = document.createElement("strong");
        author.classList.add("review-author");
        author.textContent = review.author;

        const meta = document.createElement("span");
        meta.classList.add("review-meta");
        meta.textContent =
            `${review.platform} · Jugado en ${review.playedYear} · ${review.hoursPlayed} horas`;

        const score = document.createElement("div");
        score.classList.add("review-score");
        score.textContent = review.rating;

        const reviewText = document.createElement("p");
        reviewText.classList.add("review-text");
        reviewText.textContent = review.text;

        const reviewDate = document.createElement("span");
        reviewDate.classList.add("review-date");
        reviewDate.textContent =
            `Publicada el ${formatReviewDate(review.createdAt)}`;

        reviewInfo.appendChild(author);
        reviewInfo.appendChild(meta);

        reviewHeader.appendChild(reviewInfo);
        reviewHeader.appendChild(score);

        reviewCard.appendChild(reviewHeader);
        reviewCard.appendChild(reviewText);
        reviewCard.appendChild(reviewDate);

        reviewsContainer.appendChild(reviewCard);
    });

    openModal(reviewsModal);
}
function getUsers() {
    const savedUsers = localStorage.getItem(USERS_STORAGE_KEY);

    if (!savedUsers) {
        return [];
    }

    try {
        const users = JSON.parse(savedUsers);

        return Array.isArray(users) ? users : [];

    } catch (error) {
        return [];
    }
}

function saveUsers(users) {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

function getCurrentUser() {
    const currentUserId = localStorage.getItem(
        CURRENT_USER_STORAGE_KEY
    );

    if (!currentUserId) {
        return null;
    }

    const user = getUsers().find((user) => {
        return user.id === currentUserId;
    });

    if (!user) {
        localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
    }

    return user || null;
}

function updateAuthUI() {
    const currentUser = getCurrentUser();

    if (currentUser) {
        currentUserText.textContent = `Hola, ${currentUser.username}`;
        openAuthModalButton.hidden = true;
        logoutButton.hidden = false;
        return;
    }

    currentUserText.textContent = "Visitante";
    openAuthModalButton.hidden = false;
    logoutButton.hidden = true;
}

function showAuthForm(mode) {
    const isLogin = mode === "login";

    loginForm.hidden = !isLogin;
    registerForm.hidden = isLogin;

    showLoginButton.classList.toggle("active", isLogin);
    showRegisterButton.classList.toggle("active", !isLogin);

    loginMessage.textContent = "";
    registerMessage.textContent = "";
}

function openAuthDialog(mode = "login") {
    showAuthForm(mode);
    openModal(authModal);
}

function createUserId() {
    return `user-${Date.now()}-${Math.random()
        .toString(16)
        .slice(2)}`;
}

function renderGames(gamesToShow) {
    gamesContainer.innerHTML = "";
    pagination.innerHTML = "";

    gameCount.textContent = `Juegos encontrados: ${gamesToShow.length}`;

    if (gamesToShow.length === 0) {
        gamesContainer.innerHTML = `
            <div class="no-results">
                No encontramos videojuegos con esos filtros.
            </div>
        `;

        return;
    }

    const totalPages = Math.ceil(gamesToShow.length / GAMES_PER_PAGE);

    if (currentPage > totalPages) {
        currentPage = totalPages;
    }

    const startIndex = (currentPage - 1) * GAMES_PER_PAGE;
    const endIndex = startIndex + GAMES_PER_PAGE;

    const gamesOnCurrentPage = gamesToShow.slice(startIndex, endIndex);

    gamesOnCurrentPage.forEach((game) => {
        const gameCard = document.createElement("article");

        const scoreText = game.score === null ? "N/D" : game.score;

        const scoreClass =
            game.score === null
                ? "score-pending"
                : getScoreClass(game.score);

        const userScoreText =
            game.userScore === null
                ? "Sin votos"
                : `${game.userScore}/100`;

        gameCard.classList.add("game-card");
        const videoEmbedUrl = getYouTubeEmbedUrl(game.videoUrl);

const videoSection = videoEmbedUrl
    ? `
        <div class="game-video">
            <iframe
                src="${videoEmbedUrl}"
                title="Video de ${game.title}"
                loading="lazy"
                allowfullscreen>
            </iframe>
        </div>
    `
    : `
        <p class="video-pending">
            Tráiler o gameplay próximamente.
        </p>
    `;
        const reviewAmount = getReviewsForGame(game.id).length;
        gameCard.innerHTML = `
    <div class="game-image">
        <img
            src="${game.image}"
            alt="Portada de ${game.title}"
            loading="lazy"
        >
    </div>

    <div class="game-info">
        <h3>${game.title}</h3>

        <p><strong>Plataformas:</strong> ${game.platforms.join(", ")}</p>
        <p><strong>Género:</strong> ${game.genre}</p>
        <p><strong>Año de salida:</strong> ${game.year}</p>

        <div class="score-row">
            <div class="score ${scoreClass}">
                ${scoreText}
            </div>

            <div class="user-score">
                Usuarios<br>
                <strong>${userScoreText}</strong>
            </div>
        </div>

        <div class="game-description">
            <h4>Descripción del juego</h4>
            <p>${game.description}</p>
            ${videoSection}
        </div>

        <div class="game-reviews-summary">
            <button
                class="reviews-button"
                data-review-game-id="${game.id}"
            >
                Ver reviews (${reviewAmount})
            </button>
        </div>

        <button class="rate-button" data-game-id="${game.id}">
            Puntuar juego
        </button>
    </div>
`;

        gamesContainer.appendChild(gameCard);
    });

    renderPagination(totalPages, gamesToShow);

    const rateButtons = document.querySelectorAll(".rate-button");

rateButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const gameId = button.dataset.gameId;

        selectedGame = games.find((game) => game.id === gameId);

        const currentUser = getCurrentUser();

        if (!currentUser) {
            openAuthDialog("login");
            return;
        }

        selectedGameName.textContent = `Puntuar: ${selectedGame.title}`;

        if (currentUser.completedGames < 100) {
            eligibilityChoices.style.display = "none";

            eligibilityMessage.textContent =
                `Tu perfil indica ${currentUser.completedGames} juegos terminados. Necesitás al menos 100 para asignar puntajes.`;

            openModal(eligibilityModal);
            return;
        }

        eligibilityMessage.textContent = "";
        eligibilityChoices.style.display = "flex";

        openModal(eligibilityModal);
    });
});
const reviewButtons = document.querySelectorAll(".reviews-button");

reviewButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const gameId = button.dataset.reviewGameId;

        const game = games.find((game) => game.id === gameId);

        openReviewsModal(game);
    });
});
}

function renderPagination(totalPages, gamesToShow) {
    if (totalPages <= 1) {
        return;
    }

    for (let page = 1; page <= totalPages; page++) {
        const pageButton = document.createElement("button");

        pageButton.textContent = page;

        if (page === currentPage) {
            pageButton.classList.add("active-page");
        }

        pageButton.addEventListener("click", () => {
            currentPage = page;

            renderGames(gamesToShow);

            gamesContainer.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });

        pagination.appendChild(pageButton);
    }
}

function getFilteredAndSortedGames() {
    const searchText = searchInput.value.toLowerCase();
    const selectedPlatform = platformFilter.value;
    const selectedOrder = sortFilter.value;

    let filteredGames = games.filter((game) => {
        const matchesName = game.title
            .toLowerCase()
            .includes(searchText);

        const matchesPlatform =
            selectedPlatform === "Todos" ||
            game.platforms.includes(selectedPlatform);

        return matchesName && matchesPlatform;
    });

    if (selectedOrder === "highest") {
        filteredGames.sort((a, b) => b.score - a.score);

    } else if (selectedOrder === "lowest") {
        filteredGames.sort((a, b) => a.score - b.score);

    } else if (selectedOrder === "newest") {
        filteredGames.sort((a, b) => b.year - a.year);

    } else if (selectedOrder === "oldest") {
        filteredGames.sort((a, b) => a.year - b.year);

    } else if (selectedOrder === "name") {
        filteredGames.sort((a, b) => a.title.localeCompare(b.title));
    }

    return filteredGames;
}

function filterAndSortGames() {
    currentPage = 1;

    renderGames(getFilteredAndSortedGames());
}


document.getElementById("answerYes").addEventListener("click", () => {
    const currentUser = getCurrentUser();

    if (!currentUser) {
        closeModal(eligibilityModal);
        openAuthDialog("login");
        return;
    }

    if (currentUser.completedGames < 100) {
        eligibilityChoices.style.display = "none";

        eligibilityMessage.textContent =
            "Necesitás tener registrados al menos 100 videojuegos terminados.";

        return;
    }

    closeModal(eligibilityModal);

    ratingForm.reset();
    ratingMessage.textContent = "";
    ratingMessage.className = "form-message";

    ratingGameTitle.textContent = `Puntuar: ${selectedGame.title}`;
function loadGamePlatforms(game) {
    playedPlatform.innerHTML = `
        <option value="">Seleccioná una plataforma</option>
    `;

    game.platforms.forEach((platform) => {
        const option = document.createElement("option");

        option.value = platform;
        option.textContent = platform;

        playedPlatform.appendChild(option);
    });
}

function loadGameYears(game) {
    const currentYear = new Date().getFullYear();

    playedYear.innerHTML = `
        <option value="">Seleccioná un año</option>
    `;

    for (let year = currentYear; year >= game.year; year--) {
        const option = document.createElement("option");

        option.value = year;
        option.textContent = year;

        playedYear.appendChild(option);
    }
}
    loadGamePlatforms(selectedGame);
    loadGameYears(selectedGame);

    openModal(ratingModal);
});

document.getElementById("answerNo").addEventListener("click", () => {
    eligibilityChoices.style.display = "none";

    eligibilityMessage.textContent =
        "Podés seguir leyendo análisis y reseñas, pero necesitás haber terminado 100 videojuegos para asignar puntajes.";
});

ratingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const finishedMain = document.querySelector(
        'input[name="finishedMain"]:checked'
    );

    if (!finishedMain) {
        ratingMessage.textContent =
            "Indicá si terminaste la historia principal.";

        ratingMessage.className = "form-message";
        return;
    }

    if (finishedMain.value === "no") {
        ratingMessage.textContent =
            "Para puntuar un juego, primero necesitás terminar su historia principal.";

        ratingMessage.className = "form-message";
        return;
    }

    const rating = Number(document.getElementById("userRating").value);
    const hoursPlayed = Number(document.getElementById("hoursPlayed").value);
    const reviewText = document.getElementById("userReview").value.trim();
    const currentUser = getCurrentUser();

if (!currentUser) {
    ratingMessage.textContent =
        "Necesitás iniciar sesión para publicar una review.";

    ratingMessage.className = "form-message";
    return;
}
    const newReview = {
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        gameId: selectedGame.id,
        author: currentUser.username,
        authorId: currentUser.id,
        platform: playedPlatform.value,
        playedYear: Number(playedYear.value),
        hoursPlayed: hoursPlayed,
        rating: rating,
        text: reviewText,
        createdAt: new Date().toISOString()
    };

    const currentReviews = getReviews();

    currentReviews.push(newReview);

    saveReviews(currentReviews);

    ratingMessage.textContent =
        `Tu review de ${rating}/100 para ${selectedGame.title} fue guardada correctamente.`;

    ratingMessage.className = "form-message success";

    renderGames(getFilteredAndSortedGames());

    ratingForm.reset();
});

document.getElementById("closeEligibilityModal").addEventListener("click", () => {
    closeModal(eligibilityModal);
});

document.getElementById("closeRatingModal").addEventListener("click", () => {
    closeModal(ratingModal);
});

document.getElementById("closeReviewsModal").addEventListener("click", () => {
    closeModal(reviewsModal);
});

searchInput.addEventListener("input", filterAndSortGames);
platformFilter.addEventListener("change", filterAndSortGames);
sortFilter.addEventListener("change", filterAndSortGames);

openAuthModalButton.addEventListener("click", () => {
    openAuthDialog("login");
});

closeAuthModalButton.addEventListener("click", () => {
    closeModal(authModal);
});

showLoginButton.addEventListener("click", () => {
    showAuthForm("login");
});

showRegisterButton.addEventListener("click", () => {
    showAuthForm("register");
});

registerForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const username = document
        .getElementById("registerUsername")
        .value
        .trim();

    const email = document
        .getElementById("registerEmail")
        .value
        .trim()
        .toLowerCase();

    const password = document
        .getElementById("registerPassword")
        .value;

    const passwordConfirm = document
        .getElementById("registerPasswordConfirm")
        .value;

    const completedGames = Number(
        document.getElementById("completedGames").value
    );

    if (password !== passwordConfirm) {
        registerMessage.textContent =
            "Las contraseñas no coinciden.";

        return;
    }

    const users = getUsers();

    const emailAlreadyUsed = users.some((user) => {
        return user.email === email;
    });

    const usernameAlreadyUsed = users.some((user) => {
        return user.username.toLowerCase() === username.toLowerCase();
    });

    if (emailAlreadyUsed) {
        registerMessage.textContent =
            "Ese correo ya tiene una cuenta registrada.";

        return;
    }

    if (usernameAlreadyUsed) {
        registerMessage.textContent =
            "Ese nombre de usuario ya está ocupado.";

        return;
    }

    const newUser = {
        id: createUserId(),
        username: username,
        email: email,

        // Solo para este prototipo.
        // En una web real la contraseña nunca se guarda así.
        password: password,

        completedGames: completedGames,
        createdAt: new Date().toISOString()
    };

    users.push(newUser);

    saveUsers(users);

    localStorage.setItem(
        CURRENT_USER_STORAGE_KEY,
        newUser.id
    );

    updateAuthUI();

    registerForm.reset();

    closeModal(authModal);
});

loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document
        .getElementById("loginEmail")
        .value
        .trim()
        .toLowerCase();

    const password = document
        .getElementById("loginPassword")
        .value;

    const user = getUsers().find((user) => {
        return user.email === email && user.password === password;
    });

    if (!user) {
        loginMessage.textContent =
            "Correo o contraseña incorrectos.";

        return;
    }

    localStorage.setItem(
        CURRENT_USER_STORAGE_KEY,
        user.id
    );

    updateAuthUI();

    loginForm.reset();

    closeModal(authModal);
});

logoutButton.addEventListener("click", () => {
    localStorage.removeItem(CURRENT_USER_STORAGE_KEY);

    updateAuthUI();
});


renderGames(games);

updateAuthUI();