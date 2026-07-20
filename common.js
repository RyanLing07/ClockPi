/**
 * Contains all the common functions used within different pages, 
 * such as the clock, alarm, and white noise functionality. --RL
 */


let time = new Date();
let clock;
let currentMinutes = time.getMinutes();
let currentHours = time.getHours();
let currentSeconds = time.getSeconds();
let currentDay = time.getDate();
let currentMonth = time.getMonth();
let currentAM = currentHours < 12 ? "AM" : "PM";

const month = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

//initialize clock and alarm on page load
function initClock() {
    updateAlarm();
    updateClock();
    clock = setInterval(updateClock, 1000);
}

function updateClock() {
    document.getElementById("ampm").innerHTML = currentAM;
    currentSeconds++;

    if (currentSeconds === 60) {
        currentSeconds = 0;
        currentMinutes++;
    }

    if (currentMinutes === 60) {
        currentMinutes = 0;
        currentHours++;
    }

    if (currentHours === 24) {
        currentHours = 0;
        checkMonth();
        checkDay();
        document.getElementById("date").innerHTML = month[currentMonth] + " " + currentDay;

        // Pages like desk.html hook in here to refresh things that only
        // need updating once a day (e.g. the weather forecast).
        if (typeof onDayRollover === "function") {
            onDayRollover();
        }
    }

    currentAM = currentHours >= 12 ? "PM" : "AM";
    let displayHours = currentHours % 12;
    displayHours = displayHours === 0 ? 12 : displayHours;

    document.getElementById("clock").innerHTML = displayHours.toString().padStart(2, "0") + ":" + currentMinutes.toString().padStart(2, "0");
    document.getElementById("ampm").innerHTML = currentAM;

    // Checked only after hours/minutes/AM-PM have all finished rolling
    // that way it always matches --RL
    if (currentSeconds === 0) {
        onAlarmCheck();
    }

    if (currentDay % 10 === 1 && currentDay !== 11) {
        document.getElementById("date").innerHTML = month[currentMonth] + " " + currentDay + "st";
    } else if (currentDay % 10 === 2 && currentDay !== 12) {
        document.getElementById("date").innerHTML = month[currentMonth] + " " + currentDay + "nd";
    } else if (currentDay % 10 === 3 && currentDay !== 13) {
        document.getElementById("date").innerHTML = month[currentMonth] + " " + currentDay + "rd";
    } else {
        document.getElementById("date").innerHTML = month[currentMonth] + " " + currentDay + "th";
    }
}

function changeView(view) {
    switch (view) {
        case "desk":
            window.location.href = "desk.html";
            break;
        case "sleep":
            window.location.href = "index.html";
            break;
        case "alarm":
            window.location.href = "alarm.html";
            break;
        case "settings":
            window.location.href = "settings.html";
            break;
        default:
            break;
    }
}

function checkMonth() {
    currentMonth = new Date().getMonth();
}

function checkDay() {
    currentDay = new Date().getDate();
}

function updateAlarm() {
    if (localStorage.getItem("alarmHour") == null) {
        document.getElementById("alarm").style = "color: rgb(67, 28, 0); text-shadow: 0px 0px 10px rgb(80, 33, 0);";
        document.getElementById("alarm").innerHTML = "Alarm: --:--";
    } else {
        document.getElementById("alarm").style = "color: rgb(255, 117, 18); text-shadow: 0px 0px 10px rgb(255, 117, 18);";
        let alarmHour = localStorage.getItem("alarmHour");
        let alarmMinute = localStorage.getItem("alarmMinute");
        let alarmAM = localStorage.getItem("alarmAM");
        document.getElementById("alarm").innerHTML = "Alarm: " + alarmHour.toString().padStart(2, "0") + ":" + alarmMinute.toString().padStart(2, "0") + " " + alarmAM;
    }
}

function onAlarmCheck() {
    const alarmHour = localStorage.getItem("alarmHour");
    const alarmMinute = localStorage.getItem("alarmMinute");
    const alarmAM = localStorage.getItem("alarmAM");

    if (alarmHour === null) return;

    let displayHours = currentHours % 12;
    displayHours = displayHours === 0 ? 12 : displayHours;

    if (
        parseInt(alarmHour) === displayHours &&
        parseInt(alarmMinute) === currentMinutes &&
        alarmAM === currentAM
    ) {
        window.location.href = "activeAlarm.html";
    }
}

let isWhiteNoiseOn = false;
const whiteSound = new Audio("music.mp3");
whiteSound.loop = true;
whiteSound.volume = getVolume();

function whiteInit() {
    const stored = localStorage.getItem("whiteNoiseOn");
    isWhiteNoiseOn = stored === "true";

    if (isWhiteNoiseOn) {
        whiteSound.play();
    }
}

function toggleWhiteNoise() {
    click.currentTime = 0;
    click.play();
    isWhiteNoiseOn = !isWhiteNoiseOn;
    localStorage.setItem("whiteNoiseOn", isWhiteNoiseOn);

    if (isWhiteNoiseOn) {
        whiteSound.play();
    } else {
        whiteSound.pause();
        whiteSound.currentTime = 0;
    }
}

initClock();
whiteInit();

const click = new Audio("click.mp3");
click.play();