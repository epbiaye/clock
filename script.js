/* =================================
   CLOCK FUNCTIONS
   ================================= */

let alarmTime = "";
let alarmActive = false;
let alarmSound = new Audio("alarm.mp3");

// Updates the digital clock every second
function updateClock(){

    let now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    switch(true){
        case hours < 10:
            hours = "0" + hours;
            break;

        case minutes < 10:
            minutes = "0" + minutes;
            break;

        case seconds < 10:
            seconds = "0" + seconds;
            break;
    }

    let currentTime =
        hours + ":" + minutes + ":" + seconds;

    document.getElementById("clock").innerHTML =
        currentTime;

    let days = [
        'Sunday','Monday','Tuesday',
        'Wednesday','Thursday','Friday','Saturday'
    ];

    let months = [
        'January','February','March','April','May','June',
        'July','August','September','October','November','December'
    ];
    
    document.getElementById('clockDate').textContent = `${days[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;

    let currentHM = hours + ":" + minutes;

    if (currentHM === alarmTime && alarmActive) {
        alarmActive = false;
        alarmSound.loop = true;
        alarmSound.play();
        document.getElementById("message").textContent =
            "⏰ Alarm Ringing!";
    }
}

function setAlarm() {
    alarmTime = document.getElementById("alarmTime").value;

    if (!alarmTime) {
        alert("Select alarm time");
        return;
    }

    alarmSound.play().then(() => {
        alarmSound.pause();
        alarmSound.currentTime = 0;
    });

    alarmActive = true;

    document.getElementById("message").textContent =
        "Alarm Set For " + alarmTime;
}

function stopAlarm(){
    alarmSound.pause();
    alarmSound.currentTime = 0;
    alarmActive = false;

    document.getElementById("message").textContent =
        "Alarm Stopped";
}

// Switches between dark and light themes
function toggleTheme(){
    document.body.classList.toggle("light");

    let btn = document.getElementById("blue");

    btn.textContent =
        document.body.classList.contains("light")
            ? "Light"
            : "Dark";
}

function showAlarm(){
    document.getElementById("clockCard").classList.remove("active");
    document.getElementById("alarmCard").classList.add("active");
}

function showClock(){
    document.getElementById("alarmCard").classList.remove("active");
    document.getElementById("clockCard").classList.add("active");
}

setInterval(updateClock, 1000);