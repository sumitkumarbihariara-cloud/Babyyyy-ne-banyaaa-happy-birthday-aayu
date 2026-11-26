// ===== STAR BACKGROUND =====
const stars = document.getElementById("stars");

for (let i = 0; i < 150; i++) {
    const star = document.createElement("div");
    star.className = "star";
    const size = Math.random() * 3 + 1;
    star.style.width = size + "px";
    star.style.height = size + "px";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    stars.appendChild(star);
}

// ===== FEATURE 1 & 2: SCREEN TRANSITION =====
document.getElementById("openBtn").addEventListener("click", () => {
    document.getElementById("welcome").classList.add("hidden");
    document.getElementById("intro").classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
});

document.getElementById("continueBtn").addEventListener("click", () => {
    document.getElementById("intro").classList.add("hidden");
    document.getElementById("birthday").classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== FEATURE 3: CELEBRATION =====
document.getElementById("celebrateBtn").addEventListener("click", () => {
    celebration();
    // Reveal all the remaining feature sections without removing any feature.
    ["countdown", "gallery", "timeline", "reasons", "game", "letterSection", "final"]
        .forEach(id => document.getElementById(id).classList.remove("hidden"));
    document.getElementById("countdown").scrollIntoView({ behavior: "smooth" });
});

function celebration() {
    const emojis = ["💗", "✨", "🎉", "🌸", "♥"];
    for (let i = 0; i < 45; i++) {
        const item = document.createElement("div");
        item.className = "celebration-item";
        item.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        item.style.left = Math.random() * 100 + "vw";
        item.style.top = Math.random() * 100 + "vh";
        item.style.fontSize = Math.random() * 25 + 20 + "px";
        document.body.appendChild(item);
        setTimeout(() => item.remove(), 2500);
    }
}

// ===== FEATURE 4: COUNTDOWN =====
// Change the date here if you want a different birthday date.
const birthdayDate = new Date("2026-11-27T00:00:00");

function updateCountdown() {
    const timer = document.getElementById("timer");
    const difference = birthdayDate - new Date();

    if (difference <= 0) {
        timer.textContent = "IT'S BIRTHDAY TIME! 🎂";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);
    timer.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
}
updateCountdown();
setInterval(updateCountdown, 1000);

// ===== FEATURE 7: CLICKABLE REASONS =====
const reasonMessages = [
    "baccchhaa hum ro denge ye html me likheaya h letter ❤️",
    "js me fir likha h rha kutta gpt kya kre hum 😭😭😭 ✨",
    "itne der ki mehnat kharab ho gyi 😭😭. 🌸",
    "nhi bn pai to code rahega n wo bhej denge usme se padh lena. 💗",
    "sorry yarrr baccha hum kya kreee 😭😭s. 🎁",
    "You deserve happiness, peace and success. 🌙",
    "Y ye sb gpt ki wajah se humko rona aara. 🫶",
    "sb kharab ho gya jiiii 😭🌷",
    "solly baccha humesha khush rehna bhagwan ji ki kripa tumpe bni rhe. 🌍",
    "And finally... Happy Birthday, januuu ❤️"
];

document.querySelectorAll(".reason").forEach((button, index) => {
    button.addEventListener("click", () => {
        alert(reasonMessages[index]);
    });
});

// ===== FEATURE 8: HEART GAME =====
let score = 0;
let gameInterval = null;
let gameTimeout = null;
const gameArea = document.getElementById("gameArea");
const startGameButton = document.getElementById("startGame");

startGameButton.addEventListener("click", startGame);

function startGame() {
    score = 0;
    gameArea.innerHTML = "";
    document.getElementById("gameWin").classList.add("hidden");
    updateScore();
    clearInterval(gameInterval);
    clearTimeout(gameTimeout);

    gameInterval = setInterval(createHeart, 850);
    gameTimeout = setTimeout(() => {
        clearInterval(gameInterval);
        if (score < 10) alert("Game over! Try again 💗");
    }, 20000);
}

function createHeart() {
    if (score >= 10) {
        clearInterval(gameInterval);
        return;
    }

    const heart = document.createElement("button");
    heart.type = "button";
    heart.textContent = "💗";
    heart.className = "heartTarget";
    heart.style.left = Math.random() * 80 + "%";
    heart.style.top = Math.random() * 70 + "%";

    heart.addEventListener("click", () => {
        score++;
        updateScore();
        heart.remove();

        if (score >= 10) {
            clearInterval(gameInterval);
            clearTimeout(gameTimeout);
            document.getElementById("gameWin").classList.remove("hidden");
            celebration();
        }
    });

    gameArea.appendChild(heart);
    setTimeout(() => heart.remove(), 1800);
}

function updateScore() {
    document.getElementById("score").textContent = `Hearts: ${score} / 10`;
}

// ===== FEATURE 9: LETTER =====
const myLetter = `Dear Aayush,

Happy Birthday! ❤️

baccha ab jesa bhi h efforts hi samajh lena humko nhi aata
sikha dena babu aap to mahan ho 🙏🏻😭.

I wish you success, peace, laughter
and everything your heart hopes for.

May this new year of your life
be truly special.

Happy Birthday babu 😭🙏🏻✨

yarrrrr likhe kaha letter gayab n ho jaye
baccha I'm soooo sorry hum perfect to nhi h but i love you yarr
hum sach me tumhare sath rehna chahte
hum mile the to soche nhi the tum mere liye itne special bn jaoge
but ab to daily aapke pyar me pagal hote ja rhe
sambhal lo wrna hospital le jana padega 🫪
baccha yarrr thank you soooo muuchhhhhhh mera har time mera sath dene ko
tum bahut pyare ho yarrrr cutiee ho kitni care krte meri
baccha i don't know hum sath honge ki nhi🥺 but hum humesha tumse pyar karenge
mtlb bhale sath n ho but tumko jb jarurat pade hume yaad krna hum h humesha aapke sath
i love you yarrrr 😭😭😭 hum chahte h tum mere sath rho but force nhi krna chahte
tumhare pass bhi samasyaye h or sath h hum bahut acche nhi h mtlb tumse jhuth bolte h I'm so sorry
i hope hum tumko sb pehle hi bta diye hoteee sorry humko maff kr dena
i love you soooo muuchhhhhhh mera baccha meri jaan mera karejaaa 🥺 ✨ 🫀 😭`;

let letterInterval = null;

document.getElementById("letterBtn").addEventListener("click", typeLetter);

function typeLetter() {
    const box = document.getElementById("letterBox");
    box.textContent = "";
    let index = 0;
    clearInterval(letterInterval);

    letterInterval = setInterval(() => {
        box.textContent += myLetter.charAt(index);
        index++;
        if (index >= myLetter.length) clearInterval(letterInterval);
    }, 25);
}

// ===== FEATURE 10: FINAL SURPRISE =====
document.getElementById("finalBtn").addEventListener("click", () => {
    celebration();
    document.getElementById("final").scrollIntoView({ behavior: "smooth" });
});
