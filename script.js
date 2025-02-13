const checkBoxList = document.querySelectorAll(".check-box");      //selecting element
const inputFields = document.querySelectorAll(".goal-input");      //selecting element
const progressLabel = document.querySelector(".progress-lable");      //selecting element
const progressbar = document.querySelector(".progress-bar");      //selecting element
const progressvalue = document.querySelector(".progress-value");
const addGoalBtn = document.getElementById("add-goal-btn");      //selecting element

const allQuotes = [
  "Raise the bar by completing your goals!",
  "Well begun is half done!",
  "Just a step away, keep going!",
  "Whoa! You just completed all the goals, time to chill :)",
]; //quotes

const allGoals = JSON.parse(localStorage.getItem("allGoals")) || {};
let completedGoalcount = Object.values(allGoals).filter(
  (goal) => goal.completed
).length;     //fetching the data in local storage

function updateProgress() {
  const totalGoals = document.querySelectorAll(".goal-input").length;
  progressvalue.style.width = `${(completedGoalcount / totalGoals) * 100}%`;
  progressvalue.firstElementChild.innerHTML = `${completedGoalcount}/${totalGoals} Completed`;
  progressLabel.innerHTML = allQuotes[completedGoalcount] || allQuotes[allQuotes.length - 1];
} // progress bar update

function handleCheckboxClick(event) {
  const checkbox = event.currentTarget;
  const inputField = checkbox.nextElementSibling;
  const inputId = inputField.id;

  if (!inputField.value.trim()) {
    progressbar.classList.add("show-error");
    return;
  }

  progressbar.classList.remove("show-error");
  checkbox.classList.toggle("checked"); // Toggle visual selection
  checkbox.parentElement.classList.toggle("completed");

  allGoals[inputId].completed = !allGoals[inputId].completed;
  completedGoalcount = Object.values(allGoals).filter(
    (goal) => goal.completed
  ).length;
  updateProgress();
  localStorage.setItem("allGoals", JSON.stringify(allGoals));
} // logic for check box

function handleDeleteButtonClick(event) {
  const goalContainer = event.currentTarget.parentElement;
  const inputId = goalContainer.querySelector(".goal-input").id;

  delete allGoals[inputId];
  localStorage.setItem("allGoals", JSON.stringify(allGoals));

  goalContainer.remove();
  completedGoalcount = Object.values(allGoals).filter(
    (goal) => goal.completed
  ).length;
  updateProgress();
}//deletr the button


document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".check-box").forEach((checkbox) => {
    checkbox.addEventListener("click", handleCheckboxClick);
  });

  document.querySelectorAll(".close-btn").forEach((button) => {
    button.addEventListener("click", handleDeleteButtonClick);
  });

  document.querySelectorAll(".goal-input").forEach((input) => {
    input.addEventListener("input", (e) => {
      const inputId = e.target.id;
      if (!allGoals[inputId]) {
        allGoals[inputId] = { name: e.target.value, completed: false };
      } else {
        allGoals[inputId].name = e.target.value;
      }
      localStorage.setItem("allGoals", JSON.stringify(allGoals));
    });
  });

  updateProgress();
}); // This is event listen

addGoalBtn.addEventListener("click", () => {
  const goalContainer = document.createElement("div");
  goalContainer.className = "goal-container";

  const checkBox = document.createElement("div");
  checkBox.className = "check-box";

  const checkMark = document.createElement("img");
  checkMark.className = "check-mark";
  checkMark.src = "images/select.svg";
  checkMark.alt = "select";
  checkBox.appendChild(checkMark);

  const inputField = document.createElement("input");
  inputField.className = "goal-input";
  inputField.type = "text";
  inputField.placeholder = "Add new goal...";
  inputField.id = `goal-${Date.now()}`;

  const deleteButton = document.createElement("button");
  deleteButton.className = "close-btn";
  deleteButton.innerHTML = "×";

  goalContainer.append(checkBox, inputField, deleteButton);
  document
    .querySelector(".app-container")
    .insertBefore(goalContainer, addGoalBtn);

  checkBox.addEventListener("click", handleCheckboxClick);
  deleteButton.addEventListener("click", handleDeleteButtonClick);
  inputField.addEventListener("input", (e) => {
    const inputId = e.target.id;
    if (!allGoals[inputId]) {
      allGoals[inputId] = { name: e.target.value, completed: false };
    } else {
      allGoals[inputId].name = e.target.value;
    }
    localStorage.setItem("allGoals", JSON.stringify(allGoals));
  });
}); // this function is add new goal add 
