const cityname = document.getElementById("name");
const temp = document.getElementById("temperature");
const feelslike = document.getElementById("feels-like");
const logoutText = document.getElementById("logout-text");

logoutText.addEventListener("click", function(){
    window.location.href = "index.html";
    alert("Do you really wanna logout")
});

const h1 = document.createElement("h1");
h1.classList.add("Welcome");

const currentUser = JSON.parse(localStorage.getItem("currentUser"));
h1.innerHTML = `Hi ${currentUser}, <br> Good Morning`;
document.getElementById("Welcome-text").appendChild(h1);

const inputvalue = "Lahore";
const apikey = "013f57b6c837762140ff880e9bc4fe90";
const url = `https://api.openweathermap.org/data/2.5/weather?q=${inputvalue}&appid=${apikey}&units=metric`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            console.log(data);
            cityname.textContent = data.name;
            temp.textContent = `Temperature: ${data.main.temp} °C`;
            feelslike.textContent = `Feels Like: ${data.main.feels_like} °C`;
            const temperature= temp.textContent;
            const feeling = feelslike.textContent;
            const weather = {
                temperature,
                feeling
            }
            localStorage.setItem(`${inputvalue}`, JSON.stringify(weather));
        })
        .catch(error => {
            console.error("Error fetching weather data:", error);
        });

        // Wait until DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  // Bar Chart
  const ctxBar = document.getElementById('habitBarChart');
  if (ctxBar) {
    new Chart(ctxBar, {
      type: 'bar',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
          label: 'Habits Completed',
          data: [3, 5, 4, 2, 6, 7, 5], // Sample data
          backgroundColor: '#4B9AFC',
          borderRadius: 10,
          barThickness: 30
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              stepSize: 1
            }
          }
        }
      }
    });
  }

  // Doughnut Chart
  const ctxDoughnut = document.getElementById('habitDoughnutChart');
  if (ctxDoughnut) {
    new Chart(ctxDoughnut, {
      type: 'doughnut',
      data: {
        labels: ['Fitness', 'Mindfulness', 'Study', 'Sleep'],
        datasets: [{
          label: 'Category Breakdown',
          data: [25, 20, 30, 25],
          backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#8E44AD'],
          hoverOffset: 10,
          borderWidth: 2,
          cutout: '70%'
        }]
      },
      options: {
        plugins: {
          legend: {
            position: 'right'
          }
        }
      }
    });
  }
});

