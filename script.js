// =====================================
// GUESS MASTER - MAIN SETTINGS
// =====================================
// =====================================
// GAME SOUND FUNCTIONS
// =====================================
let soundEnabled = true;

function playSound(soundId) {

    if (!soundEnabled) return;

    let sound = document.getElementById(soundId);

    if (sound) {
        sound.currentTime = 0;
        sound.play().catch(() => {});
    }
}

// =====================================
// SOUND ON/OFF SETTING
// =====================================

function toggleSound() {

    soundEnabled = !soundEnabled;

    let button = document.getElementById("soundButton");

    if (soundEnabled) {
        button.innerText = "🔊 Sound: ON";
    } else {
        button.innerText = "🔇 Sound: OFF";
    }
}
let playerName = localStorage.getItem("playerName") || "Player";
let playerXP = Number(localStorage.getItem("playerXP")) || 0;

let playerLevel = 1;

let totalGames = Number(localStorage.getItem("totalGames")) || 0;
let totalWins = Number(localStorage.getItem("totalWins")) || 0;
let totalLosses = Number(localStorage.getItem("totalLosses")) || 0;

let gameHistory = JSON.parse(
    localStorage.getItem("gameHistory") || "[]"
);
// =====================================
// PLAYER PROFILE SYSTEM
// =====================================

function updatePlayerProfile() {

    playerLevel = Math.floor(playerXP / 100) + 1;

    let levels = [
        "Beginner",
        "Explorer",
        "Expert",
        "Master",
        "Legend"
    ];

    let title = levels[Math.min(playerLevel - 1, 4)];

    document.getElementById("profileName").innerText =
        "Name: " + playerName;

    document.getElementById("playerLevel").innerText =
        "Level: " + playerLevel + " - " + title;

    document.getElementById("playerXP").innerText =
        "XP: " + playerXP;

    document.getElementById("xpProgress").innerText =
        "Next Level: " + (100 - (playerXP % 100)) + " XP remaining";
  let progress = playerXP % 100;

document.getElementById("xpFill").style.width =
    progress + "%";
}
// =====================================
// EARN XP SYSTEM
// =====================================

function earnXP(points) {

    playerXP += points;

    localStorage.setItem("playerXP", playerXP);

    updatePlayerProfile();
}

document.getElementById("welcomeMessage").innerText =
    "Welcome to Guess Master, " + playerName + "!";
updatePlayerProfile();

// =====================================
// START GAME
// =====================================

function startGame() {

    let enteredName =
        document.getElementById("playerName").value.trim();
    if (enteredName === "") {
        document.getElementById("nameMessage").innerText =
            "Please enter your name!";
        return;
    }

    playerName = enteredName;

    localStorage.setItem("playerName", playerName);

    document.getElementById("startScreen").style.display = "none";
    document.getElementById("gameScreen").style.display = "block";

    document.getElementById("welcomeMessage").innerText =
        "Welcome to Guess Master, " + playerName + "!";

}


// =====================================
// GAME NAVIGATION
// =====================================

function showNumberGame() {
    document.querySelector(".number-game").style.display = "block";
    document.querySelector(".word-game").style.display = "none";
    document.querySelector(".picture-game").style.display = "none";
}

function showWordGame() {
    document.querySelector(".number-game").style.display = "none";
    document.querySelector(".word-game").style.display = "block";
    document.querySelector(".picture-game").style.display = "none";
}

function showPictureGame() {
    document.querySelector(".number-game").style.display = "none";
    document.querySelector(".word-game").style.display = "none";
    document.querySelector(".picture-game").style.display = "block";

    displayPicture();
}


// =====================================
// NUMBER GUESSING GAME
// =====================================

let maxNumber = 100;
let secretNumber = Math.floor(Math.random() * maxNumber) + 1;
let attempts = 0;
let score = 0;
let gameFinished = false;

let highScore = Number(localStorage.getItem("highScore")) || 0;

function updateNumberScreen() {
    document.getElementById("attempts").innerText =
        "Attempts: " + attempts;

    document.getElementById("score").innerText =
        "Score: " + score;

    document.getElementById("highScore").innerText =
        "High Score: " + highScore;
}

function setDifficulty(number, level) {
    maxNumber = number;
    newGame();

    document.getElementById("message").innerText =
    level + " Mode: Guess between 1 and " + maxNumber;
}

function newGame() {
    secretNumber = Math.floor(Math.random() * maxNumber) + 1;
    attempts = 0;
    score = 0;
    gameFinished = false;

    document.getElementById("guessInput").value = "";
    document.getElementById("message").innerText =
    "Guess a number between 1 and " + maxNumber + ".";

    updateNumberScreen();
}

function checkGuess() {
    if (gameFinished) {
        document.getElementById("message").innerText =
            "Game finished! Start a new game.";
        return;
    }

    let guess = Number(
        document.getElementById("guessInput").value
    );

    if (
        document.getElementById("guessInput").value.trim() === "" ||
        !Number.isInteger(guess) ||
        guess < 1 ||
        guess > maxNumber
    ) {
        document.getElementById("message").innerText =
            "Enter a valid number between 1 and " + maxNumber;
        return;
    }

    attempts++;

    if (guess === secretNumber) {
        score = Math.max(10, 100 - (attempts - 1) * 10);
        gameFinished = true;

        document.getElementById("message").innerText =
            "Correct Answer! You won!";
      playSound("correctSound");
      playSound("victorySound");

        if (score > highScore) {
            highScore = score;
            localStorage.setItem("highScore", highScore);
        }

        totalGames++;
        totalWins++;
      earnXP(20);

        addGameHistory("Number Game", "Won", score);
        updateStatistics();

    } else if (guess < secretNumber) {
        document.getElementById("message").innerText =
            "Too Low! Try a Higher Number.";
      playSound("wrongSound");

    } else {
        document.getElementById("message").innerText =
            "Too High! Try a Lower Number.";
      playSound("wrongSound");
    }

    if (!gameFinished && attempts >= 10) {
        gameFinished = true;
document.getElementById("message").innerText =
            "Game Over! The correct number was " + secretNumber;

        totalGames++;
        totalLosses++;

        addGameHistory("Number Game", "Lost", 0);
        updateStatistics();
    }

    updateNumberScreen();
}


// =====================================
// WORD GUESSING GAME
// =====================================

let words = [
    { word: "apple", clue: "A fruit that keeps the doctor away.", difficulty: "easy" },
    { word: "mango", clue: "The king of fruits.", difficulty: "easy" },
    { word: "sun", clue: "It gives us light during the day.", difficulty: "easy" },
    { word: "banana", clue: "A yellow fruit loved by monkeys.", difficulty: "easy" },
    { word: "tiger", clue: "A big cat with black stripes.", difficulty: "easy" },
    { word: "lion", clue: "Known as the king of the jungle.", difficulty: "easy" },
    { word: "grapes", clue: "A small fruit that grows in bunches.", difficulty: "easy" },
    { word: "rabbit", clue: "An animal with long ears.", difficulty: "easy" },
    { word: "monkey", clue: "An animal that loves climbing trees.", difficulty: "easy" },
    { word: "zebra", clue: "An animal with black and white stripes.", difficulty: "easy" },
    { word: "mouse", clue: "A small animal with a long tail.", difficulty: "easy" },
    { word: "laptop", clue: "A portable computer.", difficulty: "easy" },
    { word: "camera", clue: "Used to take photographs.", difficulty: "easy" },
    { word: "star", clue: "It shines in the night sky.", difficulty: "easy" },
    { word: "cloud", clue: "It floats in the sky.", difficulty: "easy" },
    { word: "river", clue: "A natural flowing water body.", difficulty: "easy" },
    { word: "school", clue: "A place where students learn.", difficulty: "easy" },
    { word: "garden", clue: "A place where flowers grow.", difficulty: "easy" },
    { word: "bus", clue: "A vehicle used by many passengers.", difficulty: "easy" },
    { word: "ant", clue: "A tiny insect that works in groups.", difficulty: "easy" },
    { word: "bee", clue: "An insect that makes honey.", difficulty: "easy" },
    { word: "snake", clue: "A long reptile without legs.", difficulty: "easy" },
    { word: "turtle", clue: "An animal with a hard shell.", difficulty: "easy" },
    { word: "camel", clue: "An animal known as the ship of the desert.", difficulty: "easy" },
    { word: "horse", clue: "An animal that people can ride.", difficulty: "easy" },
    { word: "bear", clue: "A large furry animal.", difficulty: "easy" },
    { word: "pencil", clue: "Used for writing and drawing.", difficulty: "easy" },
    { word: "eraser", clue: "Used to remove pencil marks.", difficulty: "easy" },
    { word: "clock", clue: "It tells us the time.", difficulty: "easy" },
    { word: "bottle", clue: "Used to store water.", difficulty: "easy" },
    { word: "rain", clue: "Water falling from clouds.", difficulty: "easy" },
    { word: "wind", clue: "Moving air.", difficulty: "easy" },
    { word: "earth", clue: "The planet on which we live.", difficulty: "easy" },
    { word: "gold", clue: "A valuable yellow metal.", difficulty: "easy" },
    { word: "key", clue: "Used to open a lock.", difficulty: "easy" },
    { word: "lock", clue: "Used to secure a door.", difficulty: "easy" },
    { word: "shoe", clue: "Worn on the feet.", difficulty: "easy" },
    { word: "drum", clue: "A musical instrument that you hit.", difficulty: "easy" },
    { word: "ship", clue: "A large vehicle that travels on water.", difficulty: "easy" },
    { word: "wolf", clue: "A wild animal related to dogs.", difficulty: "easy" },

    { word: "elephant", clue: "The largest land animal.", difficulty: "medium" },
    { word: "computer", clue: "An electronic device used for computing.", difficulty: "medium" },
    { word: "keyboard", clue: "We use it to type letters.", difficulty: "medium" },
    { word: "giraffe", clue: "An animal with a very long neck.", difficulty: "medium" },
    { word: "orange", clue: "A citrus fruit.", difficulty: "medium" },
    { word: "bicycle", clue: "A vehicle with two wheels.", difficulty: "medium" },
    { word: "rainbow", clue: "A colourful arc in the sky.", difficulty: "medium" },
    { word: "watermelon", clue: "A large fruit with green skin and red flesh.", difficulty: "medium" },
    { word: "strawberry", clue: "A red fruit with tiny seeds.", difficulty: "medium" },
    { word: "papaya", clue: "A tropical fruit with orange flesh.", difficulty: "medium" },
    { word: "peacock", clue: "India's national bird.", difficulty: "medium" },
    { word: "penguin", clue: "A bird that cannot fly but swims.", difficulty: "medium" },
    { word: "printer", clue: "A machine that prints documents.", difficulty: "medium" },
    { word: "speaker", clue: "A device that produces sound.", difficulty: "medium" },
    { word: "mountain", clue: "A very high natural landform.", difficulty: "medium" },
    { word: "hospital", clue: "A place where sick people receive care.", difficulty: "medium" },
    { word: "library", clue: "A place full of books.", difficulty: "medium" },
    { word: "bridge", clue: "A structure built over a river or road.", difficulty: "medium" },
    { word: "train", clue: "A vehicle that runs on railway tracks.", difficulty: "medium" },
    { word: "airplane", clue: "A vehicle that flies in the sky.", difficulty: "medium" },
    { word: "butterfly", clue: "An insect with colourful wings.", difficulty: "medium" },
    { word: "crocodile", clue: "A large reptile that lives near water.", difficulty: "medium" },
    { word: "refrigerator", clue: "A machine that keeps food cold.", difficulty: "medium" },
    { word: "television", clue: "A device used to watch programmes.", difficulty: "medium" },
    { word: "football", clue: "A sport played with a ball and goals.", difficulty: "medium" },
    { word: "cricket", clue: "A sport played with a bat and ball.", difficulty: "medium" },
    { word: "basketball", clue: "A sport where players throw a ball into a hoop.", difficulty: "medium" },
    { word: "chess", clue: "A board game played with black and white pieces.", difficulty: "medium" },
    { word: "guitar", clue: "A musical instrument with strings.", difficulty: "medium" },
    { word: "piano", clue: "A musical instrument with black and white keys.", difficulty: "medium" },
    { word: "ocean", clue: "A very large body of salt water.", difficulty: "medium" },
    { word: "island", clue: "Land surrounded by water.", difficulty: "medium" },
    { word: "planet", clue: "A large object that orbits a star.", difficulty: "medium" },
    { word: "rocket", clue: "A vehicle used to travel into space.", difficulty: "medium" },
    { word: "silver", clue: "A shiny precious metal.", difficulty: "medium" },
    { word: "crown", clue: "A king or queen wears this.", difficulty: "medium" },
    { word: "castle", clue: "A large fortified building.", difficulty: "medium" },
    { word: "jacket", clue: "A piece of clothing worn over a shirt.", difficulty: "medium" },
    { word: "calendar", clue: "It shows days, weeks and months.", difficulty: "medium" },
    { word: "compass", clue: "An instrument that helps find directions.", difficulty: "medium" },

    { word: "astronaut", clue: "A person who travels into space.", difficulty: "hard" },
    { word: "helicopter", clue: "An aircraft with rotating blades.", difficulty: "hard" },
    { word: "umbrella", clue: "Used to protect us from rain.", difficulty: "hard" },
    { word: "notebook", clue: "A book used for writing notes.", difficulty: "hard" },
    { word: "badminton", clue: "A sport played with a racket and shuttlecock.", difficulty: "hard" },
    { word: "mirror", clue: "It shows your reflection.", difficulty: "hard" },
    { word: "volcano", clue: "A mountain that can release lava.", difficulty: "hard" },
    { word: "desert", clue: "A very dry region with little rainfall.", difficulty: "hard" },
    { word: "diamond", clue: "A very hard precious stone.", difficulty: "hard" },
    { word: "kangaroo", clue: "An Australian animal that hops.", difficulty: "hard" },
    { word: "dolphin", clue: "A clever sea mammal.", difficulty: "hard" },
    { word: "parrot", clue: "A colourful bird that can copy sounds.", difficulty: "hard" },
    { word: "squirrel", clue: "A small animal that climbs trees.", difficulty: "hard" },
    { word: "telephone", clue: "A device used to communicate over distance.", difficulty: "hard" },
    { word: "koala", clue: "An Australian animal that eats eucalyptus leaves.", difficulty: "hard" },
    { word: "sunglasses", clue: "Worn to protect eyes from sunlight.", difficulty: "hard" },
    { word: "volleyball", clue: "A team sport played over a net.", difficulty: "hard" },
    { word: "adventure", clue: "An exciting or unusual experience.", difficulty: "hard" },
    { word: "knowledge", clue: "Information and understanding gained through learning.", difficulty: "hard" },
    { word: "mystery", clue: "Something difficult to explain or understand.", difficulty: "hard" }
];
let selectedDifficulty = "easy";
let currentIndex = 0;
let currentWord = "";
let usedWords = [];
let wordScore = Number(localStorage.getItem("wordScore")) || 0;
let totalWordsPlayed = Number(localStorage.getItem("totalWordsPlayed")) || 0;
let correctAnswers = Number(localStorage.getItem("correctAnswers")) || 0;
let wrongAnswers = Number(localStorage.getItem("wrongAnswers")) || 0;
let hintUsed = false;
let wordAnswered = false;

function nextWord() {
    let selectedWords = words.filter(
        item => item.difficulty === selectedDifficulty
    );

    if (usedWords.length >= selectedWords.length) {
        usedWords = [];
    }

    let availableWords = selectedWords.filter(
        item => !usedWords.includes(item.word)
    );

    let selectedWord =
        availableWords[Math.floor(Math.random() * availableWords.length)];

    currentWord = selectedWord.word;
    usedWords.push(currentWord);

    hintUsed = false;
    wordAnswered = false;

    document.getElementById("wordClue").innerText =
        "Clue: " + selectedWord.clue;

    document.getElementById("wordInput").value = "";
    document.getElementById("wordHint").innerText = "";
    document.getElementById("wordMessage").innerText = "";
}

function setWordDifficulty(level) {
    selectedDifficulty = level;
    usedWords = [];
    nextWord();
}

function showHint() {
    if (wordAnswered) return;

    hintUsed = true;

    document.getElementById("wordHint").innerText =
        "Hint: First letter is " + currentWord[0].toUpperCase() +
        " and the word has " + currentWord.length + " letters.";
}

function checkWord() {
    if (wordAnswered) {
        document.getElementById("wordMessage").innerText =
            "Select Next Word to continue.";
        return;
    }
  let answer = document.getElementById("wordInput").value
        .trim().toLowerCase();

    if (answer === "") {
        document.getElementById("wordMessage").innerText =
            "Please enter your answer.";
        return;
    }

    if (answer === currentWord) {
        wordAnswered = true;
        totalWordsPlayed++;
        correctAnswers++;

        if (!hintUsed) {
            wordScore += 10;
        } else {
            wordScore += 5;
        }

        document.getElementById("wordMessage").innerText =
            "Correct Answer! Well done!";
      playSound("correctSound");
      playSound("victorySound");

        updateWordStatistics();
      totalGames++;
totalWins++;
      earnXP(20);
addGameHistory("Word Game", "Won", wordScore);
updateStatistics();

    } else {
        document.getElementById("wordMessage").innerText =
            "Wrong Answer! Try again.";
      playSound("wrongSound");
    }
}

function updateWordStatistics() {
    document.getElementById("wordScore").innerText =
        "Word Score: " + wordScore;

    document.getElementById("totalWordsPlayed").innerText =
        "Total Words Played: " + totalWordsPlayed;

    document.getElementById("correctAnswers").innerText =
        "Correct Answers: " + correctAnswers;

    document.getElementById("wrongAnswers").innerText =
        "Wrong Answers: " + wrongAnswers;

    let accuracy = totalWordsPlayed === 0
        ? 0
        : Math.round((correctAnswers / totalWordsPlayed) * 100);

    document.getElementById("wordAccuracy").innerText =
        "Accuracy: " + accuracy + "%";

    localStorage.setItem("wordScore", wordScore);
    localStorage.setItem("totalWordsPlayed", totalWordsPlayed);
    localStorage.setItem("correctAnswers", correctAnswers);
    localStorage.setItem("wrongAnswers", wrongAnswers);
}

// =====================================
// PICTURE GUESSING GAME
// =====================================

let pictures = [
    {
        image: "https://images.unsplash.com/photo-1560807707-8cc77767d783?w=500",
        answer: "dog",
        clue: "This animal is known as man's best friend.",
        difficulty: "easy"
    },
    {
        image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=500",
        answer: "dog",
        clue: "This furry animal is often kept as a pet.",
        difficulty: "easy"
    },
  
    {
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500",
        answer: "cat",
        clue: "This animal says meow.",
        difficulty: "easy"
    },
    {
        image: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=500",
        answer: "rabbit",
        clue: "This animal has long ears and loves carrots.",
        difficulty: "easy"
    },
    {
        image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=500",
        answer: "parrot",
        clue: "This colourful bird can imitate sounds.",
        difficulty: "easy"
    },
    {
        image: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=500",
        answer: "turtle",
        clue: "This animal carries a hard shell.",
        difficulty: "easy"
    },
    {
        image: "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=500",
        answer: "horse",
        clue: "This animal can be ridden.",
        difficulty: "easy"
    },
    {
        image: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=500",
        answer: "fox",
        clue: "This clever wild animal has a bushy tail.",
        difficulty: "easy"
    },
    {
        image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=500",
        answer: "panda",
        clue: "This black and white animal loves bamboo.",
        difficulty: "easy"
    },
    {
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=500",
        answer: "nature",
        clue: "This is the natural world around us.",
        difficulty: "easy"
    },

    {
        image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=500",
        answer: "elephant",
        clue: "This animal has a long trunk.",
        difficulty: "medium"
    },
    {
        image: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=500",
        answer: "tiger",
        clue: "This wild animal has orange fur and black stripes.",
        difficulty: "medium"
    },
  
    {
        image: "https://images.unsplash.com/photo-1547721064-da6cfb341d50?w=500",
        answer: "giraffe",
        clue: "This animal has a very long neck.",
        difficulty: "medium"
    },
    {
        image: "https://images.unsplash.com/photo-1501706362039-c6e80948a666?w=500",
        answer: "zebra",
        clue: "This animal has black and white stripes.",
        difficulty: "medium"
    },
    {
        image: "https://images.unsplash.com/photo-1551986782-d0169b3f8fa7?w=500",
        answer: "penguin",
        clue: "This bird lives in cold regions and cannot fly.",
        difficulty: "medium"
    },
    {
        image: "https://images.unsplash.com/photo-1607153333879-c174d265f1d2?w=500",
        answer: "dolphin",
        clue: "This intelligent sea animal can jump out of water.",
        difficulty: "medium"
    },
    {
        image: "https://images.unsplash.com/photo-1549608276-5786777e6587?w=500",
        answer: "owl",
        clue: "This bird is known for its large eyes.",
        difficulty: "medium"
    },
    {
        image: "https://images.unsplash.com/photo-1550951298-5c6b95a1d2a5?w=500",
        answer: "kangaroo",
        clue: "This animal carries its baby in a pouch.",
        difficulty: "medium"
    },
    {
        image: "https://images.unsplash.com/photo-1497206365907-f5e630693df0?w=500",
        answer: "flamingo",
        clue: "This pink bird often stands on one leg.",
        difficulty: "medium"
    },
    {
        image: "https://images.unsplash.com/photo-1564419320461-6870880221ad?w=500",
        answer: "crocodile",
        clue: "This large reptile lives near rivers.",
        difficulty: "medium"
    },

    {
        image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500",
        answer: "dog",
        clue: "This animal is a popular household pet.",
        difficulty: "hard"
    },
      {
        image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=500",
        answer: "lion",
        clue: "This animal is known as the king of the jungle.",
        difficulty: "hard"
    },
    {
        image: "https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=500",
        answer: "leopard",
        clue: "This wild cat has a spotted coat.",
        difficulty: "hard"
    },
    {
        image: "https://images.unsplash.com/photo-1564460576398-ef55d99548b2?w=500",
        answer: "wolf",
        clue: "This wild animal often lives and hunts in a pack.",
        difficulty: "hard"
    },
    {
        image: "https://images.unsplash.com/photo-1611689342806-0863700ce1e4?w=500",
        answer: "eagle",
        clue: "This powerful bird has excellent eyesight.",
        difficulty: "hard"
    },
    {
        image: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=500",
        answer: "rhinoceros",
        clue: "This large animal has a horn on its nose.",
        difficulty: "hard"
    },
    {
        image: "https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=500",
        answer: "hippopotamus",
        clue: "This huge animal spends much of its time in water.",
        difficulty: "hard"
    },
    {
        image: "https://images.unsplash.com/photo-1545670723-196ed0954986?w=500",
        answer: "octopus",
        clue: "This sea creature has eight arms.",
        difficulty: "hard"
    },
    {
        image: "https://images.unsplash.com/photo-1591608971362-f08b2a75731a?w=500",
        answer: "peacock",
        clue: "This bird is famous for its colourful tail feathers.",
        difficulty: "hard"
    },
    {
        image: "https://images.unsplash.com/photo-1557008075-7f2c5efa4cfd?w=500",
        answer: "polar bear",
        clue: "This white bear lives in the Arctic.",
        difficulty: "hard"
    },
];

let currentPictureIndex = 0;
let selectedPictureDifficulty = "easy";
let pictureAnswered = false;

function displayPicture() {
    let filteredPictures = pictures.filter(
        picture => picture.difficulty === selectedPictureDifficulty
    );

    let image = document.getElementById("pictureImage");

    if (filteredPictures.length === 0) {
        image.style.display = "none";

        document.getElementById("pictureMessage").innerText =
            "No pictures available for this difficulty.";

        return;
    }

    image.style.display = "block";

    let selectedPicture =
        filteredPictures[currentPictureIndex % filteredPictures.length];

    image.src = selectedPicture.image;

    pictureAnswered = false;
}

function setPictureDifficulty(level) {
    selectedPictureDifficulty = level;
    currentPictureIndex = 0;

    document.getElementById("pictureInput").value = "";
    document.getElementById("pictureHint").innerText = "";
    document.getElementById("pictureMessage").innerText = "";

    displayPicture();
}

function checkPictureAnswer() {
    let filteredPictures = pictures.filter(
        picture => picture.difficulty === selectedPictureDifficulty
    );
  if (filteredPictures.length === 0) return;

    if (pictureAnswered) {
        document.getElementById("pictureMessage").innerText =
            "Select Next Picture to continue.";
        return;
    }

    let userAnswer = document.getElementById("pictureInput").value
        .trim().toLowerCase();

    if (userAnswer === "") {
        document.getElementById("pictureMessage").innerText =
            "Please enter your answer.";
        return;
    }

    let selectedPicture =
        filteredPictures[currentPictureIndex % filteredPictures.length];

    if (userAnswer === selectedPicture.answer) {
        pictureAnswered = true;

        document.getElementById("pictureMessage").innerText =
            "Correct Answer! Well done!";
      playSound("correctSound");
      playSound("victorySound");
      totalGames++;
totalWins++;
      earnXP(20);
addGameHistory("Picture Game", "Won", 10);
updateStatistics();
    } else {
        document.getElementById("pictureMessage").innerText =
            "Wrong Answer! Try again.";
      playSound("wrongSound");
    }
}

function showPictureHint() {
    let filteredPictures = pictures.filter(
        picture => picture.difficulty === selectedPictureDifficulty
    );

    if (filteredPictures.length === 0) return;

    let selectedPicture =
        filteredPictures[currentPictureIndex % filteredPictures.length];

    document.getElementById("pictureHint").innerText =
        "Hint: " + selectedPicture.clue;
}

function nextPicture() {
    currentPictureIndex++;

    document.getElementById("pictureInput").value = "";
    document.getElementById("pictureHint").innerText = "";
    document.getElementById("pictureMessage").innerText = "";

    displayPicture();
}


// =====================================
// GAME STATISTICS AND HISTORY
// =====================================
function addGameHistory(game, result, points) {
    let entry = {
        game: game,
        result: result,
        points: points,
        date: new Date().toLocaleString()
    };

    gameHistory.unshift(entry);

    if (gameHistory.length > 10) {
        gameHistory.pop();
    }

    localStorage.setItem(
        "gameHistory",
        JSON.stringify(gameHistory)
    );

    displayGameHistory();
}

function displayGameHistory() {
    let historyElement = document.getElementById("gameHistory");

    if (gameHistory.length === 0) {
        historyElement.innerText = "No games played yet.";
        return;
    }

    historyElement.innerHTML = "";

    gameHistory.forEach(item => {
        let paragraph = document.createElement("p");

        paragraph.innerText =
            item.game + " - " + item.result +
            " - Score: " + item.points +
            " - " + item.date;

        historyElement.appendChild(paragraph);
    });
}

function updateStatistics() {
    document.getElementById("totalGames").innerText =
        "Total Games Played: " + totalGames;

    document.getElementById("totalWins").innerText =
        "Total Wins: " + totalWins;

    document.getElementById("totalLosses").innerText =
        "Total Losses: " + totalLosses;

    let winRate = totalGames === 0
        ? 0
        : Math.round((totalWins / totalGames) * 100);

    document.getElementById("winRate").innerText =
        "Win Rate: " + winRate + "%";

    localStorage.setItem("totalGames", totalGames);
    localStorage.setItem("totalWins", totalWins);
    localStorage.setItem("totalLosses", totalLosses);
}

function resetStatistics() {
    totalGames = 0;
    totalWins = 0;
    totalLosses = 0;
    gameHistory = [];

    localStorage.removeItem("totalGames");
    localStorage.removeItem("totalWins");
    localStorage.removeItem("totalLosses");
    localStorage.removeItem("gameHistory");

    updateStatistics();
    displayGameHistory();
}


// =====================================
// INITIALIZE GAME
// =====================================
updateNumberScreen();
updateStatistics();
updateWordStatistics();
displayGameHistory();
nextWord();
displayPicture();
// LOAD SAVED PLAYER

let savedPlayerName = localStorage.getItem("playerName");

if (savedPlayerName) {
    playerName = savedPlayerName;

    document.getElementById("startScreen").style.display = "none";
    document.getElementById("gameScreen").style.display = "block";

    document.getElementById("welcomeMessage").innerText =
        "Welcome to Guess Master, " + playerName + "!";
}