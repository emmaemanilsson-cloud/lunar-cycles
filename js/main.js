// Moon form elements

const moonForm = document.querySelector("#moon-form");
const moonDateInput = document.querySelector("#moon-date");
const errorMessage = document.querySelector("#moon-error");
const todayBtn = document.querySelector("#today-button");

// Moon display elements

const moonImageElement = document.querySelector("#moon-image");
const moonPhaseElement = document.querySelector("#moon-phase");
const moonIlluminationElement = document.querySelector("#moon-illumination");
const moonDistanceElement = document.querySelector("#moon-distance");
const moonAgeElement = document.querySelector("#lunar-age");
const moonDayOfCycle = document.querySelector("#day-of-cycle");

// Video elements

const moonVideo = document.querySelector(".moon-video");
const videoToggle = document.querySelector("#video-toggle");

// Date input with todays date

const today = new Date();
const formattedToday = today.toLocaleDateString("sv-SE");
moonDateInput.value = formattedToday;

// Update the API URL if a date is selected

async function fetchMoon(date) {
  let url = "https://www.cyclecalcs.com/v2/moon";

  if (date) {
    url = `https://www.cyclecalcs.com/v2/moon?at=${date}`;
  }

  // Clear previous error message

  errorMessage.textContent = "";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch moon data`);
    }
    const moonData = await response.json();
    displayMoon(moonData);
  } catch (error) {

    // Display fallback image and error message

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
// Display moon data

function displayMoon(moonData) {
  // display current phase name
  moonPhaseElement.textContent = moonData.data.phase.name;
  // display illumination in percent
  moonIlluminationElement.textContent = `${moonData.data.phase.illumination_percent} %`;
  // format and display dictance to moon in km
  moonDistanceElement.textContent = `${Math.round(moonData.data.distance_km).toLocaleString("sv-SE")} km`;
  // display lunar age
  moonAgeElement.textContent = `${moonData.data.phase.age_days} days`;
  // display day of the lunar cycle
  moonDayOfCycle.textContent = `Day ${moonData.data.phase.day_of_cycle}`;
  // update moon inage based an phase code
  moonImageElement.src = `images/moons/${moonData.data.phase.code}.webp`;
  // update image alt text
  moonImageElement.alt = `The moon is in its ${moonData.data.phase.name} phase`;
  //remove revious error styling
  moonPhaseElement.classList.remove("is-error");
  moonImageElement.classList.remove("is-error");
}

// Handle date form submission

moonForm.addEventListener("submit", function (event) {
  event.preventDefault();
  
  const selectedDate = moonDateInput.value;
  fetchMoon(selectedDate);
});

// Reset date input and fetch todays moon data

todayBtn.addEventListener("click", function () {
  fetchMoon();
  moonDateInput.value = formattedToday;
});

// set video speed
moonVideo.playbackRate = 0.3;

// if user wants reduced motion preference

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if (reducedMotion.matches === true) {
  moonVideo.pause();
  videoToggle.textContent = "Play";
}

// Toggle video playback

videoToggle.addEventListener("click", function () {
  if (moonVideo.paused === true) {
    moonVideo.play();
    videoToggle.textContent = "Pause";
  } else {
    moonVideo.pause();
    videoToggle.textContent = "Play";
  }
});

// fetch current moon data on page load

fetchMoon();