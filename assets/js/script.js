//WORLD WONDERS GAME

//LEVEL 1- SEVEN WONDERS

let wonders = [ 
    {
        name: "Great Wall of China",
        image: "./assets/images/great-wall.png",
        hint: "It is located in China"
    },

    {
        name: "Petra",
        image: "./assets/images/petra.png",
        hint: "This ancient city is located in Jordan"
    },

    {
        name: "Christ the Redeemer",
        image: "./assets/images/christ-the-redeemer.png",
        hint: "This famous statue overlooks Rio De Janeiro"
    },

    {
        name: "Machu Picchu",
        image: "./assets/images/machu-picchu.png",
        hint: "This ancient Inca city is located in Peru"
    },

    {
        name: "Chichen Itza",
        image: "./assets/images/chichen-itza-mexico.png",
        hint: "This ancient Mayan city is located in Mexico"
    },

    {
        name: "Colosseum",
        image: "./assets/images/colosseum.jpeg",
        hint: "This ancient amphitheatre is located in Rome"
    },

    {
        name: "Taj Mahal",
        image: "./assets/images/taj-mahal.jpeg",
        hint: "This beautiful white marble monument is located in India"
    }
];


// HTML ELEMENTS - OPENING AND LANDING PAGES

let openingPage = document.getElementById("opening-page");
let landingPage = document.getElementById("landing-page");
let startButton = document.getElementById("start");
let loseMessage = document.getElementById("lose-message");


// HTML ELEMENTS - LEVEL ONE

let gamePage = document.getElementById("game-page");
let levelComplete = document.getElementById("level-one-complete");
let submitButton =document.getElementById("submit");
let restartButton = document.getElementById("restart-one");
let nextLevelButton = document.getElementById("start-level-two");
let landmarkImage = document.getElementById("china");
let answerInput = document.getElementById("answer");
let roundDisplay = document.getElementById("round");
let feedback = document.getElementById("feedback-one");
let attemptDisplay = document.getElementById("attempts-one");
let hintDisplay = document.getElementById("hint-one");
let finalScoreOne = document.getElementById("final-score-one");




//HTML ELEMENTS - LEVEL TWO 

let levelTwoPage = document.getElementById("level-two");
let levelTwoComplete = document.getElementById("level-two-complete");
let submitButtonTwo = document.getElementById("submit-two");
let restartButtonTwo = document.getElementById("restart-two");
let flagImage = document.getElementById("flag-image");
let answerInputTwo = document.getElementById("answer-two");
let roundDisplayTwo = document.getElementById("round-two");
let feedbackTwo = document.getElementById("feedback-two");
let attemptDisplayTwo = document.getElementById("attempts-two");
let hintDisplayTwo = document.getElementById("hint-two");
let timerDisplayTwo = document.getElementById("timer-two");
let scoreDisplayTwo = document.getElementById("score-two");
let loseMessageTwo = document.getElementById("lose-message-two");
let finalScoreTwo = document.getElementById("final-score-two");


//HTML ELEMENTS - LEVEL THREE


let levelThreePage = document.getElementById("level-three");
let levelThreeComplete = document.getElementById("level-three-complete");
let submitButtonThree = document.getElementById("submit-three");
let restartButtonThree = document.getElementById("restart-three");
let nextLevelThreeButton = document.getElementById("start-level-three");
let libertyImage = document.getElementById("landmark");
let answerInputThree = document.getElementById("answer-three");
let roundDisplayThree = document.getElementById("round-three");
let feedbackThree = document.getElementById("feedback-three");
let attemptDisplayThree = document.getElementById("attempts-three");
let hintDisplayThree = document.getElementById("hint-three");
let timerDisplayThree = document.getElementById("timer-three");
let scoreDisplayThree = document.getElementById("score-three");
let loseMessageThree = document.getElementById("lose-message-three");

//CONTINUE BUTTON

let continueButton = document.getElementById("continue");

//GAME VARIABLES

let currentRound = 0;
let attempts = 5;
let questionFinished = false;

let timeLeft = 60;
let timer;

let score = 0;
let pointsPerQuestion = 10 ;
let targetScore = 200;

//CONTINUE GAME PROGRESS SAVING

let currentLevel = 1;

function saveGame() {

    let gameProgress = {
        currentLevel: currentLevel,
        currentRound: currentRound,
        currentRoundTwo: currentRoundTwo,
        currentRoundThree: currentRoundThree,

        attempts : attempts,
        attemptsTwo: attemptsTwo,
        attemptsThree: attemptsThree,

        questionFinished: questionFinished,
        questionFinishedTwo: questionFinishedTwo,
        questionFinishedThree: questionFinishedThree,

        score: score,
        levelTwoScore: levelTwoScore,
        levelThreeScore: levelThreeScore,
    
        timeLeft: timeLeft,

        answer: answerInput.value,
        answerTwo: answerInputTwo.value,
        answerThree: answerInputThree.value,

        feedback: feedback.textContent,
        feedbackTwo: feedbackTwo.textContent,
        feedbackThree: feedbackThree.textContent,

        hint: hintDisplay.textContent,
        hintTwo: hintDisplayTwo.textContent,
        hintThree: hintDisplayThree.textContent,
    };
    
    localStorage.setItem("gameProgress", JSON.stringify(gameProgress));

}

//CHECK FOR A SAVE GAME

function checkSavedGame(){

    let savedGame = localStorage.getItem("gameProgress");

    if (savedGame !== null) {
        continueButton.disabled = false;
    } else {
        continueButton.disabled = true;
    }
}

// CONTINUE GAME

function continueGame() {

    let savedGame = localStorage.getItem("gameProgress");

    if (savedGame === null) {
        return;
    }

    let gameProgress = JSON.parse(savedGame);

    currentLevel = gameProgress.currentLevel;

    currentRound = gameProgress.currentRound;
    currentRoundTwo = gameProgress.currentRoundTwo;
    currentRoundThree = gameProgress.currentRoundThree;

    attempts = gameProgress.attempts;
    attemptsTwo = gameProgress.attemptsTwo;
    attemptsThree = gameProgress.attemptsThree;

    questionFinished = gameProgress.questionFinished;
    questionFinishedTwo = gameProgress.questionFinishedTwo;
    questionFinishedThree = gameProgress.questionFinishedThree;

    score = gameProgress.score;
    levelTwoScore = gameProgress.levelTwoScore;
    levelThreeScore = gameProgress.levelThreeScore;

    timeLeft = gameProgress.timeLeft;

    updateScore();

    if (currentLevel === 1) {

        showPage(gamePage);
        loadQuestion(true);

        answerInput.value = gameProgress.answer;
        feedback.textContent = gameProgress.feedback;
        hintDisplay.textContent = gameProgress.hint;

        attemptDisplay.textContent = "Attempts remaining: " + attempts;

        if (questionFinished) {
            submitButton.textContent = "Next Question";
            answerInput.disabled = true;
        }

    } else if (currentLevel === 2) {

        showPage(levelTwoPage);
        loadFlagQuestion(true);

        answerInputTwo.value = gameProgress.answerTwo;
        feedbackTwo.textContent = gameProgress.feedbackTwo;
        hintDisplayTwo.textContent = gameProgress.hintTwo;

        attemptDisplayTwo.textContent = "Attempts remaining: " + attemptsTwo;

        if (questionFinishedTwo) {
            submitButtonTwo.textContent = "Next Question";
            answerInputTwo.disabled = true;
        }

    } else if (currentLevel === 3) {

        showPage(levelThreePage);
        loadLandmarkQuestion(true);

        answerInputThree.value = gameProgress.answerThree;
        feedbackThree.textContent = gameProgress.feedbackThree;
        hintDisplayThree.textContent = gameProgress.hintThree;

        attemptDisplayThree.textContent = "Attempts remaining: " + attemptsThree;

        if (questionFinishedThree) {
            submitButtonThree.textContent = "Next Question";
            answerInputThree.disabled = true;
        }
    }
}


// CONTINUE BUTTON EVENT LISTENER

continueButton.addEventListener("click", function() {
    continueGame();
});


// CHECK FOR SAVED GAME WHEN PAGE LOADS

checkSavedGame();

//UPDATE SCORE

function updateScore() {

    document.getElementById("score").textContent = "Your score :" + "  "+ score;
    document.getElementById("score-two").textContent = "Your score :" + "  "+ score;
    document.getElementById("score-three").textContent = "Your score :" + "  "+ score;
}
//SHOW PAGES

function showPage(page) {

    openingPage.style.display = "none";
    landingPage.style.display = "none";
    gamePage.style.display = "none";
    levelComplete.style.display = "none";
    levelTwoPage.style.display = "none";
    levelTwoComplete.style.display = "none";
    levelThreePage.style.display = "none";
    levelThreeComplete.style.display = "none";
    
    page.style.display = "block";

};


//LANDING PAGE

setTimeout(function() {

    showPage(landingPage);

}, 4000);


//TIMER

function startTimer(resume) {

    clearInterval(timer);

    if (resume !== true) {
        timeLeft = 60;
    }

    loseMessage.style.display = "none";
    loseMessageTwo.style.display = "none";
    loseMessageThree.style.display = "none";

    let seconds = timeLeft;

    if (seconds < 10) {

        seconds = "0" + seconds;
    }   

    if (gamePage.style.display === "block") {

        document.getElementById("timer").textContent = "Time:00 :" + seconds;

         submitButton.disabled = false;
        answerInput.disabled = false;

    }else if (levelTwoPage.style.display === "block") {
        
        document.getElementById("timer-two").textContent = "Time:00 :" + seconds;
        submitButtonTwo.disabled = false;
        answerInputTwo.disabled = false;
    } else if (levelThreePage.style.display === "block") {
        document.getElementById("timer-three").textContent = "Time:00 :" + seconds;
        submitButtonThree.disabled = false;
        answerInputThree.disabled = false;
    };

    
       timer = setInterval(function() {

        timeLeft--;

        saveGame();

        let seconds = timeLeft;

        if (seconds < 10) {

            seconds = "0" + seconds;

        }
    
        if (gamePage.style.display === "block") {

            document.getElementById("timer").textContent = "Time: 00:" + seconds;
            
        } else if (levelTwoPage.style.display === "block") {

            document.getElementById("timer-two").textContent = "Time: 00:" + seconds;
        } else if (levelThreePage.style.display === "block") {

            document.getElementById("timer-three").textContent = "Time: 00:" + seconds;
        };
    
       


        // TIME HAS RUN OUT

       if (timeLeft === 0) {

    stopTimer();
//level 1 - TIME OUT MESSAGE
    if (gamePage.style.display === "block") {

    loseMessage.textContent = "Time is up ! You lost 10 points. Moving to the next question...";

    loseMessage.style.display = "block";

    submitButton.disabled = true;
    answerInput.disabled = true;

    questionFinished = true;

    saveGame();

    setTimeout(function() {

        loseMessage.style.display = "none";

        currentRound++;

        if (currentRound < wonders.length) {
            loadQuestion();
        } else {
            finalScoreOne.textContent = score ;

            showPage(levelComplete);
        }

    }, 2000);



    //level 2 - TIME OUT MESSAGE

}else if (levelTwoPage.style.display === "block") {

    loseMessageTwo.textContent = "Time is up ! You lost 10 points. Moving to the next question...";

    loseMessageTwo.style.display = "block";

    submitButtonTwo.disabled = true;
    answerInputTwo.disabled = true;

    questionFinishedTwo = true;

    saveGame();

    setTimeout(function() {

        loseMessageTwo.style.display = "none";

        currentRoundTwo++;

        if (currentRoundTwo < flags.length) {

            loadFlagQuestion();
        } else {
            finalScoreTwo.textContent = score ;

            showPage(levelTwoComplete);
        }   

    }, 2000);
    //level 3 - TIME OUT MESSAGE
    
}else if (levelThreePage.style.display === "block") {

    loseMessageThree.textContent = "Time is up ! You lost 10 points. Moving to the next question...";

    loseMessageThree.style.display = "block";

    submitButtonThree.disabled = true;
    answerInputThree.disabled = true;

    questionFinishedThree = true;

    saveGame();

    setTimeout(function() {

        loseMessageThree.style.display = "none";

        currentRoundThree++;

        if (currentRoundThree < landmark.length) {
            loadLandmarkQuestion();
        } else {

            displayFinalScore();
            showPage(levelThreeComplete);
        }
    }, 2000);

  }

}

       }, 1000);
    }
       

// STOP TIMER

function stopTimer() {

    clearInterval(timer);

}


// LOAD QUESTION

function loadQuestion(resume) {

    if (resume !== true) {

    attempts = 5;

    questionFinished = false;
    }

    answerInput.value = "";

    feedback.textContent = "";
    hintDisplay.textContent = "";

    feedback.style.color = "";

    attemptDisplay.textContent = "Attempts remaining: " + attempts;

    roundDisplay.textContent = "Round " + (currentRound + 1) + " of 7";

    landmarkImage.src = wonders[currentRound].image;

    landmarkImage.alt = "Identify this landmark";

    submitButton.textContent = "Submit";

    submitButton.disabled = false;
    answerInput.disabled = false;

    if(!questionFinished) {
        startTimer(resume);
    }

}


//START GAME

startButton.addEventListener("click", function() {

    currentLevel = 1;

    currentRound = 0;

    score = 0;

    levelTwoScore = 0;

    levelThreeScore = 0;

    updateScore();

    showPage(gamePage);

    loadQuestion();

});


//CHECK ANSWER

submitButton.addEventListener("click", function() {

//MOVE TO NEXT QUESTION

    if (questionFinished) {

        stopTimer();

        currentRound++;

        if (currentRound < wonders.length) {

            loadQuestion();

        } else {

            finalScoreOne.textContent = score ;

            showPage(levelComplete);

        }

        return;

    }


    let userAnswer = answerInput.value.trim().toLowerCase();

    let correctAnswer = wonders[currentRound].name.toLowerCase();

    

//CHECK EMPTY ANSWER

    if (userAnswer === "") {

        feedback.textContent = "Please enter an answer!";

        feedback.style.color = "red";

        return;

    }

 // CHECK CORRECT ANSWER

    if (userAnswer === correctAnswer) {

        stopTimer();

        answerInput.disabled = true;
        
        score = score + pointsPerQuestion;

        updateScore();

        feedback.textContent = "Correct. Your earned 10 points!";

        feedback.style.color = "green";

        questionFinished = true;

        submitButton.textContent = "Next Question";

    }

    else {

        attempts--;

        attemptDisplay.textContent = "Attempts remaining: " + attempts;

        feedback.textContent = "Incorrect! Try again.";

        feedback.style.color = "red";

// DISPLAY HINT AFTER THREE INCORRECT ATTEMPTS

        if (attempts === 2) {

            hintDisplay.textContent = "Hint: " + wonders[currentRound].hint;

        }


 // PLAYER HAS USED ALL FIVE ATTEMPTS

        if (attempts === 0) {

    stopTimer();

    feedback.textContent = "No more attempts! The correct answer is: " + wonders[currentRound].name;

    feedback.style.color = "red";

    questionFinished = true;

    submitButton.textContent = "Next Question";

    answerInput.disabled = true;

}
    }

});



// RESTART CURRENT LEVEL

function restartCurrentLevel() {

    stopTimer();

    score = 0;
    levelTwoScore = 0;
    levelThreeScore = 0;

    updateScore();

    loseMessage.style.display = "none";

    currentRound = 0;

    attempts = 5;

    questionFinished = false;

    answerInput.disabled = false;
    submitButton.disabled = false;

    answerInput.value = "";

    showPage(gamePage);

    loadQuestion();

}


//RESTART GAME BUTTON

restartButton.addEventListener("click", function() {

    currentLevel = 1;

    stopTimer();

    score = 0;
    levelTwoScore = 0;
    levelThreeScore = 0;

    updateScore();

    currentRound = 0;

    attempts = 5;

    questionFinished = false;

    loseMessage.style.display = "none";

    showPage(gamePage);

    loadQuestion();

});


// HOME BUTTONS

let homeButtons = document.querySelectorAll(".homeButton");

homeButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        saveGame();

        stopTimer();

        loseMessage.style.display = "none";

        showPage(landingPage);

        checkSavedGame();

    });

});



// EXIT GAME BUTTON

let exitButton = document.querySelector("#exit");

exitButton.addEventListener("click", function() {

    saveGame();

    stopTimer();

    document.body.innerHTML = `
    <div style=" min-height: 100vh; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; margin: 0;">
        <h1 style="font-size:30px; margin-bottom:15px;">Thank you for playing World Wonders!</h1>
        <p style="font-size:20px; font-weight: bold; color:#555555;">Game closed.</p>
    </div>    
    `;

});


//LEVEL 2 -FLAGS

let flags = [

    {
        name: "South Africa",
        image: "./assets/images/South-Africa.jpg",
        hint: "This country is located at the southern tip of Africa."
    },

    {
        name: "Britain",
        image: "./assets/images/Britain.jpg",
        hint: "This country includes England, Scotland and Wales."
    },

    {
        name: "Spain",
        image: "./assets/images/Spain.jpg",
        hint: "This European country is famous for flamenco dancing."
    },

    {
        name: "Ethiopia",
        image: "./assets/images/Ethiopia.jpg",
        hint: "This African country has Addis Ababa as its capital."
    },

    {
        name: "Pakistan",
        image: "./assets/images/Pakistan.jpg",
        hint: "This country is located in South Asia."
    },

    {
        name: "Ireland",
        image: "./assets/images/Ireland.jpg",
        hint: "This island country is famous for its green landscapes."
    },

    {
        name: "Colombia",
        image: "./assets/images/Colombia.jpg",
        hint: "This South American country is famous for coffee."
    },

    {
        name: "Vatican City",
        image: "./assets/images/Vatican City.jpg",
        hint: "This is the smallest independent country in the world."
    },

    {
        name: "Jamaica",
        image: "./assets/images/Jamaica.jpg",
        hint: "This Caribbean country is famous for reggae music."
    },

    {
        name: "Peru",
        image: "./assets/images/Peru.jpg",
        hint: "This South American country is home to Machu Picchu."
    }

];



//LEVEL 2 - GAME VARIABLES

let currentRoundTwo = 0;
let attemptsTwo = 5;
let questionFinishedTwo = false;
let levelTwoScore = 0;



//LOAD LEVEL 2 QUESTIONS
function loadFlagQuestion(resume) {

    if (resume !== true) {

    attemptsTwo = 5;

    questionFinishedTwo = false;
    }

    answerInputTwo.value = "";

    answerInputTwo.disabled = false;

    feedbackTwo.textContent = "";

    hintDisplayTwo.textContent = "";

    feedbackTwo.style.color = "";

    attemptDisplayTwo.textContent = "Attempts remaining: " + attemptsTwo;

    roundDisplayTwo.textContent = "Round " + (currentRoundTwo + 1) + " of 10";

    flagImage.src = flags[currentRoundTwo].image;

    flagImage.alt = "Identify this flag";

    submitButtonTwo.textContent = "Submit";

    submitButtonTwo.disabled = false;

  if(!questionFinishedTwo) {
    startTimer(resume);

}
}

//CHECK LEVEL 2 ANSWER 
function checkFlagAnswer() {

    // MOVE TO NEXT QUESTION

    if (questionFinishedTwo) {

        stopTimer();

        currentRoundTwo++;

        if (currentRoundTwo < flags.length) {

            loadFlagQuestion();

        } else {

            finalScoreTwo.textContent = score ;

            showPage(levelTwoComplete);

        }

        return;

    }

    let userAnswer = answerInputTwo.value.trim().toLowerCase();

    let correctAnswer = flags[currentRoundTwo].name.toLowerCase();

    // CHECK EMPTY ANSWER

    if (userAnswer === "") {

        feedbackTwo.textContent = "Please enter an answer!";

        feedbackTwo.style.color = "red";

        return;

    }

    // CHECK CORRECT ANSWER

    if (userAnswer === correctAnswer) {

        stopTimer();

        answerInputTwo.disabled = true;

        score = score + pointsPerQuestion;

        levelTwoScore = levelTwoScore + pointsPerQuestion;

        updateScore();

        feedbackTwo.textContent = "Correct! Well done! You earned 10 points!";

        feedbackTwo.style.color = "green";

        questionFinishedTwo = true;

        submitButtonTwo.textContent = "Next Question";

    }

    else {

        attemptsTwo--;

        attemptDisplayTwo.textContent = "Attempts remaining: " + attemptsTwo;

        feedbackTwo.textContent = "Incorrect! Try again.";

        feedbackTwo.style.color = "red";

        // DISPLAY HINT AFTER THREE INCORRECT ATTEMPTS

        if (attemptsTwo === 2) {

            hintDisplayTwo.textContent = "Hint: " + flags[currentRoundTwo].hint;

        }

        // PLAYER HAS USED ALL FIVE ATTEMPTS

        if (attemptsTwo === 0) {

            stopTimer();

            feedbackTwo.textContent = "No more attempts! The correct answer is: " + flags[currentRoundTwo].name;

            feedbackTwo.style.color = "red";

            questionFinishedTwo = true;

            submitButtonTwo.textContent = "Next Question";

            answerInputTwo.disabled = true;

        }

    }

}


//LEVEL 2- SUBMIT

submitButtonTwo.addEventListener("click", function() {

    checkFlagAnswer();

});


//START level 2

nextLevelButton.addEventListener("click", function() {

    currentLevel = 2;

    stopTimer();

    currentRoundTwo = 0;

    showPage(levelTwoPage);

    loadFlagQuestion();

});


//RESTART

restartButtonTwo.addEventListener("click", function() {

    currentLevel = 2;

    stopTimer();

    score = score - levelTwoScore;

    levelTwoScore = 0;

    updateScore();

    currentRoundTwo = 0;

    attemptsTwo = 5;

    questionFinishedTwo = false;

    showPage(levelTwoPage);

    loadFlagQuestion();

});

//LEVEL 3 - WORLD ATTRACTIONS

let landmark = [

    {   name: "Statue of Liberty",
        image: "./assets/images/Statue_of_Liberty.jpg",
        hint: " A famous green lady holding a torch high in the air, welcoming visitors to a new beginning."
       
    },

    {
        name: "Crazy Horse Memorial Mountain",
        image: "./assets/images/Crazy-Horse-Memorial-mountain.png",
        hint: "	I am a giant mountain carving honouring a Native American warrior, still under construction."
    },

    {
        name: "Iceberg Graveyard",
        image: "./assets/images/iceberg-graveyard.jpg",
        hint: "This icy resting place is where giant frozen giants gather and become trapped in shallow waters."
    },

    {
        name: "Temple of Heaven",
        image: "./assets/images/temple-heaven-beijing-china.png",
        hint: "This beautiful circular temple was built for emperors to pray for good harvests."
    },

    {
        name: "Statue of Unity",
        image: "./assets/images/statue-unity.png",
        hint: "I am the world's tallest statue, standing proudly beside a famous river in Gujarat."
    },

    {
        name: "Palace of Versailles",
        image: "./assets/images/Palace of Versailles.jpg",
        hint: "This famous palace is located just outside Paris and was home to French Kings and Queens, including Louis XIV."
    },

    {
        name: "Victoria Falls",
        image: "./assets/images/Victoria-falls.jpg",
        hint: "I am one of the world's largest waterfalls, known locally as 'The Smoke That Thunders'."
    },

    {
        name: "Pakistan Monument",
        image: "./assets/images/pakistan-monument.jpg",
        hint: "My flower-shaped design represents the unity of the country's provinces and territories."
    },

    {
        name: "Ganges River",
        image: "./assets/images/Ganges-river.jpg",
        hint: "I am a sacred river in India where millions of people come for spiritual ceremonies."
    },

    {
        name: "Fish River Canyon",
        image: "./assets/images/fish-river-canyon-namibia.jpg",
        hint: "I am home to dramatic landscapes, either a giant canyon or some of the world's tallest red sand dunes."
    },

    {
        name: "Mount Everest",
        image: "./assets/images/Mount-everest.jpg",
        hint: "	 I touch the sky as the tallest mountain on Earth."
    },

     {
        name: "Burj Al Arab",
        image: "./assets/images/Burj-Al-Arab.jpg",
        hint: "	I look like a giant sailing boat and stand on my own artificial island."
     }]

 

//LEVEL 3 - GAME VARIABLES

let currentRoundThree = 0;
let attemptsThree = 5;
let questionFinishedThree = false;
let levelThreeScore = 0;


//LOAD LEVEL 3 QUESTIONS
function loadLandmarkQuestion(resume) {

    if (resume !== true) {

    attemptsThree = 5;

    questionFinishedThree = false;
    }

    answerInputThree.value = "";

    answerInputThree.disabled = false;

    feedbackThree.textContent = "";

    hintDisplayThree.textContent = "";

    feedbackThree.style.color = "";

    attemptDisplayThree.textContent = "Attempts remaining: " + attemptsThree;

    roundDisplayThree.textContent = "Round " + (currentRoundThree + 1) + " of 12";

    libertyImage.src = landmark[currentRoundThree].image;

    libertyImage.alt = "Identify this landmark";

    submitButtonThree.textContent = "Submit";

    submitButtonThree.disabled = false;

if(!questionFinishedThree) {
    startTimer(resume);

}
}

//CHECK LEVEL 3 ANSWER 
function checkLandmarkAnswer() {

    // MOVE TO NEXT QUESTION

    if (questionFinishedThree) {

        stopTimer();

        currentRoundThree++;

        if (currentRoundThree < landmark.length) {

            loadLandmarkQuestion();

        } else {

            displayFinalScore();

            showPage(levelThreeComplete);

        }

        return;

    }

    let userAnswer = answerInputThree.value.trim().toLowerCase();

    let correctAnswer = landmark[currentRoundThree].name.toLowerCase();

    // CHECK EMPTY ANSWER

    if (userAnswer === "") {

        feedbackThree.textContent = "Please enter an answer!";

        feedbackThree.style.color = "red";

        return;

    }

    // CHECK CORRECT ANSWER

    if (userAnswer === correctAnswer) {

        stopTimer();

        answerInputThree.disabled = true;

        score = score + pointsPerQuestion;

        levelThreeScore = levelThreeScore + pointsPerQuestion;

        updateScore();

        feedbackThree.textContent = "Correct! Well done! You earned 10 points!";

        feedbackThree.style.color = "green";

        questionFinishedThree = true;

        submitButtonThree.textContent = "Next Question";

    }

    else {

        attemptsThree--;

        attemptDisplayThree.textContent = "Attempts remaining: " + attemptsThree;

        feedbackThree.textContent = "Incorrect! Try again.";

        feedbackThree.style.color = "red";

        // DISPLAY HINT AFTER THREE INCORRECT ATTEMPTS

        if (attemptsThree === 2) {

            hintDisplayThree.textContent = "Hint: " + landmark[currentRoundThree].hint;

        }

        // PLAYER HAS USED ALL FIVE ATTEMPTS

        if (attemptsThree === 0) {

            stopTimer();

            feedbackThree.textContent = "No more attempts! The correct answer is: " + landmark[currentRoundThree].name;

            feedbackThree.style.color = "red";

            questionFinishedThree = true;

            submitButtonThree.textContent = "Next Question";

            answerInputThree.disabled = true;

            checkSavedGame();

        }

    }

}

//LEVEL 3- SUBMIT

submitButtonThree.addEventListener("click", function() {

    checkLandmarkAnswer();

});


//START LEVEL 3

nextLevelThreeButton.addEventListener("click", function() {

    currentLevel = 3;

    stopTimer();

    currentRoundThree = 0;

    showPage(levelThreePage);

    loadLandmarkQuestion();

});


//RESTART level 3

restartButtonThree.addEventListener("click", function() {
    
    currentLevel = 3;


    stopTimer();

    score = score - levelThreeScore;

    levelThreeScore = 0;

    updateScore();

    currentRoundThree = 0;

    attemptsThree = 5;

    questionFinishedThree = false;

    showPage(levelThreePage);

    loadLandmarkQuestion();

});

//final score - HTML ELEMENTS

let winnerMessage = document.getElementById("winner-message");
let loserMessage = document.getElementById("loser-message");
let winnerScore = document.getElementById("winner-score");
let loserScore = document.getElementById("loser-score");


//final score display


function displayFinalScore() {
    if (score >= targetScore) {
        winnerMessage.style.display = "block";
        loserMessage.style.display = "none";

        winnerScore.textContent = score;

    } else {
        winnerMessage.style.display = "none";
        loserMessage.style.display = "block";

        loserScore.textContent = score;

        
    }

       localStorage.removeItem("gameProgress");

        checkSavedGame();
} 