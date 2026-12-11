//calling the form from html
const moonForm = document.querySelector("#moon-form");
const moonDateInput = document.querySelector("#moon-date");
const today = new Date();
const formattedToday = today.toLocaleDateString("sv-SE");
moonDateInput.value = formattedToday;
const errorMessage = document.querySelector("#moon-error");
//current moon-phase-image
const moonImageElement = document.querySelector("#moon-image");
//moon-phase connecting html by id
const moonPhaseElement = document.querySelector("#moon-phase");
//moon-illumination connecting html by id
const moonIlluminationElement = document.querySelector("#moon-illumination");
//distance to moon
const moonDistanceElement = document.querySelector("#moon-distance");
//age of moon
const moonAgeElement = document.querySelector("#lunar-age");
//day of cycle
const moonDayOfCycle = document.querySelector("#day-of-cycle");

console.log(formattedToday);

async function fetchMoon(date) {
  console.log(date);

  let url = "https://www.cyclecalcs.com/v2/moon";

  if (date) {
    url = `https://www.cyclecalcs.com/v2/moon?at=${date}`;
  }

  console.log(url);

  errorMessage.textContent = "";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch moon data`);
    }
    const moonData = await response.json();
    displayMoon(moonData);
  } catch (error) {
    moonImageElement.src = `images/misc/moon-placeholder.webp`;
    moonImageElement.alt = `The Moon partially hidden behind dark clouds`;
    moonPhaseElement.textContent = "Whoops! The Moon got lost in the clouds";
    moonPhaseElement.classList.add("is-error");
    moonImageElement.classList.add("is-error");
    moonIlluminationElement.textContent = "-";
    moonDistanceElement.textContent = "-";
    moonAgeElement.textContent = "-";
    moonDayOfCycle.textContent = "-";
    errorMessage.textContent = "Unable to load moon data. Please try again";
    console.error(error);
  }
}

function displayMoon(moonData) {
  //prints current phase name
  moonPhaseElement.textContent = moonData.data.phase.name;
  //print current illumination in percent
  moonIlluminationElement.textContent = `${moonData.data.phase.illumination_percent} %`;
  //print dictance to moon in km with space between for easier reading
  moonDistanceElement.textContent = `${Math.round(moonData.data.distance_km).toLocaleString("sv-SE")} km`;
  //print moon age
  moonAgeElement.textContent = `${moonData.data.phase.age_days} days`;
  //show day of the cycle
  moonDayOfCycle.textContent = `Day ${moonData.data.phase.day_of_cycle}`;
  //show current moon-image from folder
  moonImageElement.src = `images/moons/${moonData.data.phase.code}.webp`;
  //canges the alt-text together with moon-pic
  moonImageElement.alt = `The moon is in it's ${moonData.data.phase.name} phase`;
  moonPhaseElement.classList.remove("is-error");
  moonImageElement.classList.remove("is-error");

  console.log(moonData);
  console.log(moonData.data.phase.name);
  console.log(moonData.data.phase.illumination_percent);
  console.log(moonData.data.distance_km);
  console.log(moonData.data.phase.code);
}

fetchMoon();

//read the value that the user choose
moonForm.addEventListener("submit", function (event) {
  event.preventDefault();

  //reads the value
  const selectedDate = moonDateInput.value;
  fetchMoon(selectedDate);

  console.log(selectedDate);
  console.log("Form submited");
});
//slow down moon-video
const moonVideo = document.querySelector(".moon-video");
moonVideo.playbackRate = 0.3;

const todayBtn = document.querySelector("#today-button");

todayBtn.addEventListener("click", function () {
  fetchMoon();
  //reset the date
  moonDateInput.value = formattedToday;

  console.log(todayBtn);
});
// pause/play button to moon video
const videoToggle = document.querySelector("#video-toggle");

videoToggle.addEventListener("click", function () {
  if (moonVideo.paused === true) {
    moonVideo.play();
    videoToggle.textContent = "Pause";
  } else {
    moonVideo.pause();
    videoToggle.textContent = "Play";
  }
});
