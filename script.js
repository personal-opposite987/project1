// Daily Log
function addDailyLog() {
  let input = document.getElementById("dailyInput");
  let logs = document.getElementById("dailyLogs");
  if (input.value.trim() !== "") {
    let li = document.createElement("li");
    li.textContent = input.value;
    logs.appendChild(li);
    input.value = "";
  }
}

// To-Do List
function addTodo() {
  let date = document.getElementById("todoDate").value;
  let task = document.getElementById("todoTask").value;
  let progress = document.getElementById("todoProgress").value;
  if (date && task && progress) {
    let table = document.getElementById("todoTable");
    let row = table.insertRow();
    row.insertCell(0).textContent = date;
    row.insertCell(1).textContent = task;
    row.insertCell(2).textContent = progress;
  }
}

// Improvements
function addImprovement() {
  let fuckUp = document.getElementById("fuckUp").value;
  let improveWay = document.getElementById("improveWay").value;
  if (fuckUp && improveWay) {
    let table = document.getElementById("improvementTable");
    let row = table.insertRow();
    row.insertCell(0).textContent = fuckUp;
    row.insertCell(1).textContent = improveWay;
  }
}

// Exercise
function addExercise() {
  let date = document.getElementById("exerciseDate").value;
  let workout = document.getElementById("exerciseWorkout").value;
  if (date && workout) {
    let table = document.getElementById("exerciseTable");
    let row = table.insertRow();
    row.insertCell(0).textContent = date;
    row.insertCell(1).textContent = workout;
  }
}
