const prevMonthBtn = document.getElementById("prev-month-btn");
const nextMonthBbtn = document.getElementById("next-month-btn");
const monthYear = document.getElementById("month-year");
const monthDates = document.getElementById("month-dates");
const habitinput = document.getElementById("habit-input");
const addhabitbtn = document.getElementById("add-habit-btn");
const habitsList = document.getElementById("habits-list");
const streakDisplay = document.getElementById('streak-display');


let currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];

function rendercalendar(month,year){
    
    monthYear.textContent = `${months[month]} ${year}`
    monthDates.innerHTML='';

    const daysInaMonth = new Date(year, month+1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();
    const prevMonthLastDates = new Date(year,month,0).getDate();

    for(let i=0; i<firstDay; i++){
        const blank = document.createElement("div");
        blank.textContent = prevMonthLastDates -firstDay +1 + i;
        blank.classList.add("blank");
        monthDates.appendChild(blank);
    }

    for(let i=1; i<=daysInaMonth; i++){
        const day = document.createElement("div");
        day.textContent = i;
        if(i===currentDate.getDate() && month===currentDate.getMonth() && year===currentDate.getFullYear()){
            day.classList.add("current-day");
        }
        day.addEventListener("click", function() {
            // Toggle done class on the day (optional, for visual feedback)
            day.classList.toggle("done");
            // Mark all habits as done for this day
            const habits = document.querySelectorAll('#habits-list li');
            habits.forEach(habit => habit.classList.toggle('done'));
            updateStreak();
        });
        monthDates.appendChild(day);
    }
    setTimeout(updateStreak, 0);
}

rendercalendar(currentMonth, currentYear);

prevMonthBtn.addEventListener("click", function(){
        currentMonth--;
    if(currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    rendercalendar(currentMonth, currentYear);
})

nextMonthBbtn.addEventListener("click", function(){
    currentMonth++;
    if(currentMonth > 11){
        currentMonth = 0;
        currentYear++;
    }
    rendercalendar(currentMonth, currentYear);
});

    function addhabit(){
    let input = habitinput.value;
    if(input===''){
        alert("Please enter a value")
        return;
    }
    const habitList = document.createElement("li");
    const button = document.createElement("button");
    button.textContent = "Delete";
    habitList.textContent = input;
    habitList.classList.add("habit");
    button.classList.add("habitdelbtn");
    habitsList.appendChild(habitList);
    habitList.appendChild(button);
    habitinput.value='';
    button.addEventListener("click", function(){
        habitsList.removeChild(habitList);
    })

    const habitsarray = JSON.parse(localStorage.getItem('habitsarray')) || [];
    habitsarray.push(input);
    localStorage.setItem('habitsarray', JSON.stringify(habitsarray));
}

addhabitbtn.addEventListener("click", function(){
    addhabit();
});

let streak = 0;
function updateStreak() {
    const markedDays = document.querySelectorAll('#month-dates .done');
    streak = markedDays.length;
    if (streakDisplay) {
        streakDisplay.textContent = `Streak: ${streak}`;
    }
}

setTimeout(updateStreak, 0);




