const input = document.getElementById("newTask");

const bookingTasks = document.getElementById("bookingTasks");
const monitorTasks = document.getElementById("monitorTasks");

const addButton = document.getElementById("addTask");
const bookingForm = document.getElementById("onlineBooking");

const duration = document.getElementById("sessionDuration");

const timerDisplay = document.getElementById("timerDisplay");

const startButton = document.getElementById("startSession");
const pauseButton = document.getElementById("pauseSession");
const resetButton = document.getElementById("resetSession");

let tasks = [];
let remaining = Number(duration.value) * 60;
let timer;

function addTask() {
  let text = input.value.trim();

  if (text === "") return;

  tasks.push({
    text: text,
    done: false,
  });

  input.value = "";

  showTasks();
}

function showTasks() {
  bookingTasks.innerHTML = "";
  monitorTasks.innerHTML = "";
  tasks.forEach((task, index) => {
    bookingTasks.innerHTML += `
      <li>
        <span>${escapeHTML(task.text)}</span>

        <button
          type="button"
          data-remove="${index}"
          aria-label="Remove task"
        >×</button>
      </li>
    `;
    monitorTasks.innerHTML += `
      <li>
        <input
          type="checkbox"
          data-task="${index}"
          ${task.done ? "checked" : ""}
        >

        <span>${escapeHTML(task.text)}</span>
      </li>
    `;
  });

  updateProgress();
}

function escapeHTML(text) {
  return text.replace(/[&<>"']/g, function (char) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[char];
  });
}

function updateProgress() {
  let completed = tasks.filter((task) => task.done).length;
  let percent = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
  document.getElementById("taskProgress").style.width = percent + "%";
  document.getElementById("progressLabel").textContent = percent + "% complete";
}

addButton.addEventListener("click", addTask);

bookingTasks.addEventListener("click", function (event) {
  let index = event.target.dataset.remove;

  if (index !== undefined) {
    tasks.splice(index, 1);
    showTasks();
  }
});

monitorTasks.addEventListener("change", function (event) {
  let index = event.target.dataset.task;

  if (index !== undefined) {
    tasks[index].done = event.target.checked;
    showTasks();
  }
});

bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();
  if (tasks.length === 0) {
    document.getElementById("bookingFeedback").textContent =
      "Please add at least one task.";

    return;
  }
  document.getElementById("bookingFeedback").textContent =
    "Your session is ready!";
  document.getElementById("monitor").scrollIntoView({
    behavior: "smooth",
  });
});

function showTime() {
  let minutes = Math.floor(remaining / 60);
  let seconds = remaining % 60;

  timerDisplay.textContent =
    String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
}

startButton.addEventListener("click", function () {
  if (tasks.length === 0) {
    document.getElementById("checkinText").textContent =
      "Add your tasks before starting.";

    return;
  }
  if (timer) return;
  document.getElementById("sessionStatus").textContent = "Session live";
  startButton.disabled = true;
  pauseButton.disabled = false;
  timer = setInterval(function () {
    if (remaining > 0) {
      remaining--;
      showTime();
    } else {
      clearInterval(timer);
      timer = null;
      document.getElementById("sessionStatus").textContent = "Session complete";
      startButton.disabled = false;
      pauseButton.disabled = true;
    }
  }, 1000);
});
pauseButton.addEventListener("click", function () {
  clearInterval(timer);
  timer = null;
  document.getElementById("sessionStatus").textContent = "Paused";
  startButton.disabled = false;
  pauseButton.disabled = true;
});
resetButton.addEventListener("click", function () {
  clearInterval(timer);
  timer = null;
  remaining = Number(duration.value) * 60;
  showTime();
  document.getElementById("sessionStatus").textContent = "Not started";
  startButton.disabled = false;
  pauseButton.disabled = true;
});
duration.addEventListener("change", function () {
  if (!timer) {
    remaining = Number(duration.value) * 60;

    showTime();
  }
});
showTime();

showTasks();
