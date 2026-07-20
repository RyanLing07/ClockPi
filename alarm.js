let alarmHour;
let alarmMinute;
let alarmAM;
let alarmHover = "Hour";
let flicker = false;
let clock;
let daflicker;

const click = new Audio("click.mp3");
click.volume = getVolume();
click.play();
init();
update();
clock = setInterval(update, 100);
daflicker = setInterval(flickier, 250);

function flickier() {
    if (flicker) {
        flicker = false;
        document.getElementById("Hour").style = "color: rgb(226, 94, 0); text-shadow: 0px 0px 10px rgb(255, 117, 18);";
        document.getElementById("Minute").style = "color: rgb(255, 117, 18); text-shadow: 0px 0px 10px rgb(255, 117, 18);";
        document.getElementById("ampm").style = "color: rgb(255, 117, 18); text-shadow: 0px 0px 10px rgb(255, 117, 18);";
    } else {
        if (alarmHover == "Hour") {
            document.getElementById("Hour").style = "color: rgb(197, 82, 1); text-shadow: 0px 0px 10px rgb(181, 76, 1);";
            flicker = true;
        } else if (alarmHover == "Minute") {
            document.getElementById("Minute").style = "color: rgb(197, 82, 1); text-shadow: 0px 0px 10px rgb(181, 76, 1);";
            flicker = true;
        } else if (alarmHover == "AMPM") {
            document.getElementById("ampm").style = "color: rgb(197, 82, 1); text-shadow: 0px 0px 10px rgb(181, 76, 1);";
            flicker = true;
        }
    }
}

function init() {
    alarmHour = localStorage.getItem("alarmHour") || 7;
    alarmMinute = localStorage.getItem("alarmMinute") || 0;
    alarmAM = localStorage.getItem("alarmAM") || "AM";
}

function update() {
    document.getElementById("Hour").innerHTML = alarmHour.toString().padStart(2, "0");
    document.getElementById("Minute").innerHTML = alarmMinute.toString().padStart(2, "0");
    document.getElementById("ampm").innerHTML = alarmAM;
}

function moveAlarm() {
    click.currentTime = 0;
    click.play();

    if (alarmHover == "Hour") {
        alarmHover = "Minute";
    } else if (alarmHover == "Minute") {
        alarmHover = "AMPM";
    } else {
        alarmHover = "Hour";
    }
}

function changeAlarm() {
    click.currentTime = 0;
    click.play();

    if (alarmHover == "Hour") {
        alarmHour++;
        if (alarmHour > 12) {
            alarmHour = 1;
        }
    } else if (alarmHover == "Minute") {
        alarmMinute++;
        if (alarmMinute > 59) {
            alarmMinute = 0;
        }
    } else if (alarmHover == "AMPM") {
        if (alarmAM == "AM") {
            alarmAM = "PM";
        } else if (alarmAM == "PM") {
            alarmAM = "AM";
        }
    }
}

function saveAlarm() {
    localStorage.setItem("alarmHour", alarmHour);
    localStorage.setItem("alarmMinute", alarmMinute);
    localStorage.setItem("alarmAM", alarmAM);
    window.location.href = "index.html";
}
