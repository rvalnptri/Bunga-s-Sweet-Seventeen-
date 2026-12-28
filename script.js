
/* =====================================
   BUNGA AMELIA SHAFITRI
   17TH BIRTHDAY SURPRISE
   MADE WITH LOVE BY KAKAK
===================================== */

// OPEN WEBSITE

function openWebsite() {
    document.getElementById("welcome").style.display = "none";
    document.getElementById("website").style.display = "block";

    window.scrollTo(0, 0);

    startConfetti();
    startPetals();
    updateCountdown();
}


// BIRTHDAY COUNTDOWN

const birthdayDate = new Date(2026, 11, 29, 0, 0, 0);

function updateCountdown() {

    const now = new Date();

    const difference = birthdayDate.getTime() - now.getTime();

    const message = document.getElementById("countdownMessage");

    if (difference <= 0) {

        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";

        if (
            now.getFullYear() === 2026 &&
            now.getMonth() === 11 &&
            now.getDate() === 29
        ) {
            message.innerText = "IT'S YOUR BIRTHDAY, BUNGA! HAPPY 17TH! 🎂";
        } else {
            message.innerText = "A beautiful birthday to remember. ♡";
        }

        return;
    }

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference / 3600000) % 24);
    const minutes = Math.floor((difference / 60000) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;

    message.innerText = "Counting every beautiful moment with you. 🌷";
}

let countdownTimer = null;


// START COUNTDOWN AFTER OPENING

function startCountdown() {

    updateCountdown();

    if (countdownTimer) {
        clearInterval(countdownTimer);
    }

    countdownTimer = setInterval(updateCountdown, 1000);
}


// BLOW 17 CANDLES

function blowCandles() {

    const flames = document.querySelectorAll(".flame");

    flames.forEach((flame, index) => {

        setTimeout(() => {
            flame.classList.add("out");
        }, index * 80);

    });

    document.getElementById("cakeMessage").innerText =
        "YOUR WISHES ARE ON THEIR WAY! ✨";

    startConfetti();
}

function relightCandles() {

    const flames = document.querySelectorAll(".flame");

    flames.forEach(flame => {
        flame.classList.remove("out");
    });

    document.getElementById("cakeMessage").innerText =
        "Make your seventeen wishes, Bunga! 🎂";
}


// 17 REASONS WHY WE LOVE BUNGA

const reasons = [

    {
        title: "You Are Special",
        text: "Because there is only one Bunga Amelia Shafitri in this world."
    },

    {
        title: "Your Beautiful Smile",
        text: "Your smile has a way of making everyone around you happier."
    },

    {
        title: "Your Kind Heart",
        text: "Never lose the kindness and warmth inside your heart."
    },

    {
        title: "You Are Strong",
        text: "Even when things get difficult, you keep finding your way."
    },

    {
        title: "Your Little Laugh",
        text: "Your laughter is one of the sweetest sounds in our family."
    },

    {
        title: "You Are Unique",
        text: "You never have to be like anyone else. Being yourself is enough."
    },

    {
        title: "Your Dreams",
        text: "We love seeing you dream big and work toward your future."
    },

    {
        title: "Your Courage",
        text: "You have the courage to learn, grow, and try new things."
    },

    {
        title: "Your Personality",
        text: "There is something wonderful about the way you are."
    },

    {
        title: "Your Sweetness",
        text: "You make ordinary family moments feel more meaningful."
    },

    {
        title: "Your Creativity",
        text: "Never stop exploring all the beautiful things you can create."
    },

    {
        title: "Your Potential",
        text: "There are so many amazing things waiting for you."
    },

    {
        title: "Your Resilience",
        text: "You can stumble, rest, and start again. That is strength."
    },

    {
        title: "Your Happiness",
        text: "You deserve a life full of laughter and wonderful memories."
    },

    {
        title: "Your Future",
        text: "We cannot wait to see all the beautiful things you will achieve."
    },

    {
        title: "You Are Loved",
        text: "Never forget that your family is always cheering for you."
    },

    {
        title: "Because You Are Bunga",
        text: "And that alone is already a beautiful reason to love you."
    }

];

let reasonIndex = 0;

function nextReason() {

    reasonIndex++;

    if (reasonIndex >= reasons.length) {
        reasonIndex = 0;
    }

    const current = reasons[reasonIndex];

    document.getElementById("reasonNumber").innerText =
        String(reasonIndex + 1).padStart(2, "0") + " / 17";

    document.getElementById("reasonTitle").innerText =
        current.title;

    document.getElementById("reasonText").innerText =
        current.text;
}


// OPEN LETTER

function openLetter() {

    const letter = document.getElementById("letterContent");

    letter.style.display = "block";

    letter.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    startConfetti();
}

function closeLetter() {

    document.getElementById("letterContent").style.display = "none";

}


// RANDOM BIRTHDAY WISHES

const wishes = [

    "Semoga setiap langkahmu selalu membawa kebahagiaan. 🌷",

    "Semoga semua impian yang kamu simpan satu per satu terwujud.",

    "Semoga Allah selalu memberikan kesehatan dan umur yang berkah.",

    "Semoga kamu selalu dikelilingi orang-orang yang tulus menyayangimu.",

    "Semoga rezekimu luas, hatimu tenang, dan hidupmu penuh keberkahan.",

    "Semoga kamu selalu punya alasan untuk tersenyum setiap hari.",

    "Semoga masa depanmu lebih indah daripada semua yang pernah kamu bayangkan.",

    "Semoga kamu tumbuh menjadi perempuan yang kuat, mandiri, dan bahagia.",

    "Semoga setiap doa baik menemukan jalan untuk menjadi kenyataan.",

    "Semoga di usia 17 tahun ini kamu menemukan banyak hal yang membuatmu bersyukur.",

    "Never stop blooming, Bunga. The world needs your beautiful light.",

    "May your seventeen be full of beautiful beginnings. ♡"

];

function newWish() {

    const randomIndex = Math.floor(Math.random() * wishes.length);

    document.getElementById("wishText").innerText =
        wishes[randomIndex];

}


// MINI GAME

const secretNumber = Math.floor(Math.random() * 17) + 1;

let attempts = 0;

function guessNumber() {

    const input = Number(
        document.getElementById("guessInput").value
    );

    const result = document.getElementById("gameResult");

    if (!Number.isInteger(input) || input < 1 || input > 17) {

        result.innerText =
            "Please enter a number between 1 and 17! 🌸";

        return;
    }

    attempts++;

    if (input === secretNumber) {

        result.innerText =
            "CONGRATULATIONS, BUNGA! 🎉 You found the secret number in " +
            attempts + " attempts!";

        startConfetti();

    } else if (input < secretNumber) {

        result.innerText =
            "Too small! Try a bigger number. 💗";

    } else {

        result.innerText =
            "Too big! Try a smaller number. 🌷";

    }

}


// FINAL SURPRISE

function finalSurprise() {

    const message = document.getElementById("finalMessage");

    message.innerHTML = `

        <div style="font-size:55px">🌷🎂🎀</div>

        <h2>HAPPY 17TH BIRTHDAY!</h2>

        <h3>BUNGA AMELIA SHAFITRI</h3>

        <br>

        Dear Bunga,

        <br><br>

        Welcome to your seventeen!

        <br><br>

        May your days be filled with happiness,
        your heart with peace,
        and your future with endless possibilities.

        <br><br>

        Jangan pernah berhenti menjadi Bunga
        yang penuh semangat dan selalu punya mimpi.

        <br><br>

        You deserve all the beautiful things
        this world has to offer.

        <br><br>

        Thank you for being you.

        <br><br>

        <strong>WE LOVE YOU, BUNGA!</strong>

        <br><br>

        <span style="font-size:40px">💗✨🌸</span>

        <br>

        <small>With love, Kakak.</small>

    `;

    startConfetti();

    message.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


// CONFETTI

function startConfetti() {

    const container = document.getElementById("confetti");

    const symbols = [
        "🌸", "✨", "🤍", "💕", "🎀", "🌷", "✿"
    ];

    for (let i = 0; i < 60; i++) {

        const piece = document.createElement("span");

        piece.className = "confetti-piece";

        piece.innerText =
            symbols[Math.floor(Math.random() * symbols.length)];

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.fontSize =
            (12 + Math.random() * 20) + "px";

        piece.style.animationDuration =
            (3 + Math.random() * 4) + "s";

        piece.style.animationDelay =
            Math.random() * 1.5 + "s";

        container.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 8000);

    }

}


// FLOWER PETALS

function createPetal() {

    const container = document.getElementById("petals");

    const petal = document.createElement("span");

    petal.className = "petal";

    const flowers = ["✿", "❀", "🌸", "♡"];

    petal.innerText =
        flowers[Math.floor(Math.random() * flowers.length)];

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.fontSize =
        (12 + Math.random() * 15) + "px";

    petal.style.animationDuration =
        (6 + Math.random() * 6) + "s";

    container.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 12000);

}

let petalTimer = null;

function startPetals() {

    if (petalTimer) return;

    petalTimer = setInterval(createPetal, 650);

}


// START COUNTDOWN WHEN WEBSITE OPENS

function openWebsite() {

    document.getElementById("welcome").style.display = "none";

    document.getElementById("website").style.display = "block";

    window.scrollTo(0, 0);

    startCountdown();

    startConfetti();

    startPetals();

}
