// alert("HIIIII")
// console.log("HIIIII")

// const title = document.querySelector("#title");
// title.textContent = "Welcome!";
// title.style.color = "purple";
// title.style.backgroundColor = "black";
// title.classList.add("big");
// title.classList.remove("big");
// title.classList.toggle("hidden");
// title.innerHTML = "<b>Bold</b> welcome";

// const note = document.querySelector(".note");
// const notes = document.querySelectorAll(".note");
// const btn = document.querySelector("#btn");
// btn.style.backgroundColor="lightgray"
// btn.style.color = "black"
// btn.style.borderRadius ="10px"
// btn.style.width= "170px"
// btn.style.height="70px"
// btn.style.fontSize = "18px"
// btn.style.fontWeight = "bold"
// btn.addEventListener("click", function () {
//   alert("You clicked me");
// });

// const note1 = document.querySelector(".note1")
// note1.style.color="red"
// note1.style.backgroundColor="pink"

// const note2 = document.querySelector(".note2")
// note2.style.color ="blue"
// note2.style.backgroundColor= "pink"

const input1 = document.querySelector("#nameInput");
const input2 = document.querySelector("#emailInput");
const input3 = document.querySelector("#numberInput");
const input4 = document.querySelector("#passwordInput");
const output1 = document.querySelector("#nameOutput");
const output2 = document.querySelector("#emailOutput");
const output3 = document.querySelector("#numberOutput");
const output4 = document.querySelector("#passwordOutput");

document.querySelector("#hiBtn").addEventListener("click", () => {
  output1.textContent = `Your name is : ${input1.value}!`;
  output2.textContent = `Your email is : ${input2.value}!`;
  output3.textContent = `Your phone number is : ${input3.value}!`;
  output4.textContent = `Your password is : ${input4.value}!`;
});
