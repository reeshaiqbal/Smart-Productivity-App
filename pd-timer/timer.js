const timer = document.getElementById("timer");
const startbtn = document.getElementById("start-btn");
const pausebtn = document.getElementById("pause-btn");
const resetbtn = document.getElementById("reset-btn");
const statusupdate = document.getElementById("status");

let worktime = 0.1*60;
let shortbreak = 0.1*60;
let longbreak = 0.1*60;

let current = worktime;
let isRunning = false;
let sessioncount = 0;
let interval;
let isWorkSession = true;

function updatedisplay(){
    let minutes = Math.floor(current/60);
    let seconds = current%60;
    timer.textContent = `${minutes
        .toString()
        .padStart(2, "0")}:${seconds
            .toString()
            .padStart(2, "0")}`
}

function starttimer(){
    if(isRunning){
        return;
    }
    isRunning = true;
    interval = setInterval(() => {
         if(current>0){
        current--
        updatedisplay();
    }
    else{
        clearInterval(interval)
        isRunning = false;

        if(isWorkSession){
            sessioncount++

            if(sessioncount%4==0){
                current = longbreak;
                statusupdate.textContent = "LongBreak";
            }
            else{
                current = shortbreak;
                statusupdate.textContent = "ShortBreak"
            }}
            else{
                current = worktime;
                statusupdate.textContent = "WorkSession"
            }
            isWorkSession = !isWorkSession;
            updatedisplay();
            starttimer();
        }
    }, 1000);
}

function pausetimer(){
    clearInterval(interval)
    isRunning = false;
}

function resettimer(){
    clearInterval(interval);
    isRunning = false;
    isWorkSession = true;
    sessioncount = 0;
    current = worktime;
    statusupdate.textContent = "WorkSession"
    updatedisplay();
}

startbtn.addEventListener("click", starttimer);
pausebtn.addEventListener("click", pausetimer);
resetbtn.addEventListener("click", resettimer);

statusupdate.textContent = "WorkSession"