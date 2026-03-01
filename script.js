function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();

  const ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;
  hours = hours ? hours : 12;

  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;

  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");

  if (parseInt(hoursEl.textContent) !== hours) {
    hoursEl.classList.add("animate");
    setTimeout(() => hoursEl.classList.remove("animate"), 400);
  }

  if (parseInt(minutesEl.textContent) !== minutes) {
    minutesEl.classList.add("animate");
    setTimeout(() => minutesEl.classList.remove("animate"), 400);
  }

  hoursEl.textContent = hours;
  minutesEl.textContent = minutes;

  document.getElementById("ampm").textContent = ampm;
}

setInterval(updateClock, 1000);
updateClock();