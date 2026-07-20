let alarmHour;
let alarmMinute;
let alarmAM;
let flicker = false;
let clock;

init();
update();
clock = setInterval(update, 100);
setInterval(flickier, 250);

function flickier() {
    if (flicker) {
        flicker = false;
        document.getElementById("Hour").style = "color: rgb(226, 94, 0); text-shadow: 0px 0px 10px rgb(255, 117, 18);";
        document.getElementById("Minute").style = "color: rgb(255, 117, 18); text-shadow: 0px 0px 10px rgb(255, 117, 18);";
        document.getElementById("ampm").style = "color: rgb(255, 117, 18); text-shadow: 0px 0px 10px rgb(255, 117, 18);";
        document.getElementById("BETWEEN").style = "color: rgb(255, 117, 18); text-shadow: 0px 0px 10px rgb(255, 117, 18);";
        document.getElementById("text").style = "color: rgb(255, 117, 18); text-shadow: 0px 0px 10px rgb(255, 117, 18);";
        document.getElementById("text2").style = "color: rgb(255, 117, 18); text-shadow: 0px 0px 10px rgb(255, 117, 18);";
    } else {
        document.getElementById("Hour").style = "color: rgb(197, 82, 1); text-shadow: 0px 0px 10px rgb(181, 76, 1);";
        document.getElementById("Minute").style = "color: rgb(197, 82, 1); text-shadow: 0px 0px 10px rgb(181, 76, 1);";
        document.getElementById("ampm").style = "color: rgb(197, 82, 1); text-shadow: 0px 0px 10px rgb(181, 76, 1);";
        document.getElementById("BETWEEN").style = "color: rgb(197, 82, 1); text-shadow: 0px 0px 10px rgb(181, 76, 1);";
        document.getElementById("text").style = "color: rgb(197, 82, 1); text-shadow: 0px 0px 10px rgb(181, 76, 1);";
        document.getElementById("text2").style = "color: rgb(197, 82, 1); text-shadow: 0px 0px 10px rgb(181, 76, 1);";
        flicker = true;
    }
}

function init() {
    alarmHour = localStorage.getItem("alarmHour");
    alarmMinute = localStorage.getItem("alarmMinute");
    alarmAM = localStorage.getItem("alarmAM");
}

function update() {
    document.getElementById("Hour").innerHTML = alarmHour.toString().padStart(2, "0");
    document.getElementById("Minute").innerHTML = alarmMinute.toString().padStart(2, "0");
    document.getElementById("ampm").innerHTML = alarmAM;
}

function snooze() {
    alarmHour = parseInt(localStorage.getItem("alarmHour"));
    alarmMinute = parseInt(localStorage.getItem("alarmMinute"));
    alarmAM = localStorage.getItem("alarmAM");
    alarmMinute += 6;

    if (alarmMinute >= 60) {
        alarmMinute -= 60;
        alarmHour += 1;
        if (alarmHour === 12) {
            alarmAM = (alarmAM === "AM") ? "PM" : "AM";
        } else if (alarmHour > 12) {
            alarmHour = 1;
        }
    }

    localStorage.setItem("alarmHour", alarmHour);
    localStorage.setItem("alarmMinute", alarmMinute);
    localStorage.setItem("alarmAM", alarmAM);
    window.location.href = "index.html";
}

function desk() {
    window.location.href = "index.html";
}

const alarm = new Audio("alarm.mp3");
alarm.loop = true;
alarm.volume = getVolume();
alarm.play();
