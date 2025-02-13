// const checkBoxList = document.querySelectorAll('.check-box');  //fetch the element
// const inputFields = document.querySelectorAll('.goal-input');  //fetch the element
// const errorLabel = document.querySelector('.error-label');  //fetch the element
// const progressLabel = document.querySelector(".progress-lable");
// const progressbar = document.querySelector('.progress-bar');  //fetch the element
// const progressvalue = document.querySelector('.progress-value');  //fetch the element

// const allQuotes = [
//   "Raise the bar by completing your goals!",
//   "Well begun is half done!",
//   "Just a step away, keep going!",
//   'whoa! you just completed all the goals, time for chill :)',
// ];

// const allGoals = JSON.parse(localStorage.getItem('allGoals')) || {}
// let completedGoalcount = Object.values(allGoals).filter((goal)=> goal.completed).length // this is show the how many goal completed and show the length
// progressvalue.style.width = `${(completedGoalcount / inputFields.length) * 100}%`;
// progressvalue.firstElementChild.innerHTML = `${completedGoalcount}/${inputFields.length}`; // set dynamic number chnage
// progressLabel.innerHTML = allQuotes[completedGoalcount];

// checkBoxList.forEach((checkbox)=>{
//     checkbox.addEventListener("click", (e)=>{
//         //create a variable
//         const allGoalAdded = [...inputFields].every(function(input) {  //inputFields convert is array-type and .every is same as forEach it' every time call input box it's call 3 time becuase of i have 3 input box
//             // console.log(input.value); this is show the data and if any field empty data note show in console and print the data
//             return input.value
//         })
//         if (allGoalAdded) {
//             checkbox.parentElement.classList.toggle('completed')
//             // progressvalue.style.width = '33.33%' this is hardcoding value enter
//             const inputId = checkbox.nextElementSibling.id
//             // console.log(inputId);
//             allGoals[inputId].completed = !allGoals[inputId].completed
//             completedGoalcount = Object.values(allGoals).filter((goal)=> goal.completed).length //this update goal value it's shaw this value how many goal comapleted and track the value
//             progressvalue.style.width = `${completedGoalcount / inputFields.length * 100}%` // set width dyanmicly 
//             progressvalue.firstElementChild.innerHTML = `${completedGoalcount}/${inputFields.length} completed` // set dynamic completed task show in ui
//             progressLabel.innerHTML = allQuotes[completedGoalcount];
//             localStorage.setItem("allGoals", JSON.stringify(allGoals)) //update localstorare 
//         }else{
//             progressbar.classList.add('show-error') // add a clsss in html show-error is class name
//         }
//     })
// })

// inputFields.forEach((input) => {
//     if(allGoals[input.id]){
//         input.value = allGoals[input.id].name  //local-storage  data come back to input box 

//         if (allGoals[input.id].completed) {
//           input.parentElement.classList.add("completed");
//         }
        
//     }else{
//         progressbar.classList.add('show-error')
//     }


//     input.addEventListener('focus', ()=>{           //addEventlistener focus if user not filled 3 input box it's show the error
//          progressbar.classList.remove("show-error") // if user type goal remove automatic error 
//     })

//     input.addEventListener('input',(e) => {
//        if (allGoals[input.id] && allGoals[input.id].completed) {
//          input.value = allGoals[input.id].name;
//          return;
//        }  // this code is not change after completed 

//        if (allGoals[input.id]){
//            allGoals[input.id].name = input.value;
//         }else{
//             allGoals[input.id] = {
//                 name: input.value,
//                 completed:false,
//             }
//         }
//            //if user type in input box it's create key and key store in allgoals
//            // console.log(allGoals);
//            localStorage.setItem("allGoals", JSON.stringify(allGoals)); // json.stringify is nothig but it's convert long string it's special type of string
//     })
// })



// part two code

// const checkBoxList = document.querySelectorAll(".check-box");
// const inputFields = document.querySelectorAll(".goal-input");
// const progressLabel = document.querySelector(".progress-lable");
// const progressbar = document.querySelector(".progress-bar");
// const progressvalue = document.querySelector(".progress-value");
// const addGoalBtn = document.getElementById("add-goal-btn");

// const allQuotes = [
//   "Raise the bar by completing your goals!",
//   "Well begun is half done!",
//   "Just a step away, keep going!",
//   "Whoa! You just completed all the goals, time to chill :)",
// ];

// const allGoals = JSON.parse(localStorage.getItem("allGoals")) || {};
// let completedGoalcount = Object.values(allGoals).filter(
//   (goal) => goal.completed
// ).length;

// // Set initial progress bar state
// function updateProgress() {
//   const totalGoals = document.querySelectorAll(".goal-input").length;
//   progressvalue.style.width = `${(completedGoalcount / totalGoals) * 100}%`;
//   progressvalue.firstElementChild.innerHTML = `${completedGoalcount}/${totalGoals} Completed`;
//   progressLabel.innerHTML =
//     allQuotes[Math.min(completedGoalcount, allQuotes.length - 1)];
// }
// updateProgress();

// // Handle checkbox click
// document.addEventListener("click", (e) => {
//   if (e.target.classList.contains("check-box")) {
//     const inputId = e.target.nextElementSibling.id;
//     allGoals[inputId].completed = !allGoals[inputId].completed;
//     e.target.parentElement.classList.toggle("completed");
//     completedGoalcount = Object.values(allGoals).filter(
//       (goal) => goal.completed
//     ).length;
//     localStorage.setItem("allGoals", JSON.stringify(allGoals));
//     updateProgress();
//   }
// });

// // Handle delete button click
// document.addEventListener("click", (e) => {
//   if (e.target.classList.contains("close-btn")) {
//     const goalContainer = e.target.parentElement;
//     const inputId = goalContainer.querySelector(".goal-input").id;
//     delete allGoals[inputId];
//     localStorage.setItem("allGoals", JSON.stringify(allGoals));
//     goalContainer.remove();
//     completedGoalcount = Object.values(allGoals).filter(
//       (goal) => goal.completed
//     ).length;
//     updateProgress();
//   }
// });

// // Handle input field changes
// document.addEventListener("input", (e) => {
//   if (e.target.classList.contains("goal-input")) {
//     const inputId = e.target.id;
//     allGoals[inputId] = allGoals[inputId] || { completed: false };
//     allGoals[inputId].name = e.target.value;
//     localStorage.setItem("allGoals", JSON.stringify(allGoals));
//   }
// });

// // Add new goal
// document.getElementById("add-goal-btn").addEventListener("click", () => {
//   const goalContainer = document.createElement("div");
//   goalContainer.className = "goal-container";
//   goalContainer.innerHTML = `
//     <div class="check-box"><img class="check-mark" src="images/select.svg" alt="select"></div>
//     <input class="goal-input" type="text" placeholder="Add new goal..." id="goal-${Date.now()}">
//     <button class="close-btn">×</button>
//   `;
//   document
//     .querySelector(".app-container")
//     .insertBefore(goalContainer, addGoalBtn);
// });


//part 3 

// const checkBoxList = document.querySelectorAll(".check-box");
// const inputFields = document.querySelectorAll(".goal-input");
// const progressLabel = document.querySelector(".progress-lable");
// const progressbar = document.querySelector(".progress-bar");
// const progressvalue = document.querySelector(".progress-value");
// const addGoalBtn = document.getElementById("add-goal-btn");

// const allQuotes = [
//   "Raise the bar by completing your goals!",
//   "Well begun is half done!",
//   "Just a step away, keep going!",
//   "Whoa! You just completed all the goals, time to chill :)",
// ];

// const allGoals = JSON.parse(localStorage.getItem("allGoals")) || {};
// let completedGoalcount = Object.values(allGoals).filter(
//   (goal) => goal.completed
// ).length;

// // Set initial progress bar state
// function updateProgress() {
//   const totalGoals = document.querySelectorAll(".goal-input").length;
//   progressvalue.style.width = `${(completedGoalcount / totalGoals) * 100}%`;
//   progressvalue.firstElementChild.innerHTML = `${completedGoalcount}/${totalGoals} Completed`;
//   progressLabel.innerHTML =
//     allQuotes[Math.min(completedGoalcount, allQuotes.length - 1)];
// }
// updateProgress();

// // Handle checkbox click
// document.addEventListener("click", (e) => {
//   if (e.target.classList.contains("check-box")) {
//     const inputId = e.target.nextElementSibling.id;
//     allGoals[inputId].completed = !allGoals[inputId].completed;
//     e.target.parentElement.classList.toggle("completed");
//     completedGoalcount = Object.values(allGoals).filter(
//       (goal) => goal.completed
//     ).length;
//     localStorage.setItem("allGoals", JSON.stringify(allGoals));
//     updateProgress();
//   }
// });

// // Handle delete button click
// document.addEventListener("click", (e) => {
//   if (e.target.classList.contains("close-btn")) {
//     const goalContainer = e.target.parentElement;
//     const inputId = goalContainer.querySelector(".goal-input").id;
//     delete allGoals[inputId];
//     localStorage.setItem("allGoals", JSON.stringify(allGoals));
//     goalContainer.remove();
//     completedGoalcount = Object.values(allGoals).filter(
//       (goal) => goal.completed
//     ).length;
//     updateProgress();
//   }
// });

// // Handle input field changes
// document.addEventListener("input", (e) => {
//   if (e.target.classList.contains("goal-input")) {
//     const inputId = e.target.id;
//     allGoals[inputId] = allGoals[inputId] || { completed: false };
//     allGoals[inputId].name = e.target.value;
//     localStorage.setItem("allGoals", JSON.stringify(allGoals));
//   }
// });

// // Add new goal
// document.getElementById("add-goal-btn").addEventListener("click", () => {
//   const goalContainer = document.createElement("div");
//   goalContainer.className = "goal-container";
//   goalContainer.innerHTML = `
//     <div class="check-box"><img class="check-mark" src="images/select.svg" alt="select"></div>
//     <input class="goal-input" type="text" placeholder="Add new goal..." id="goal-${Date.now()}">
//     <button class="close-btn">×</button>
//   `;
//   document
//     .querySelector(".app-container")
//     .insertBefore(goalContainer, addGoalBtn);
// });