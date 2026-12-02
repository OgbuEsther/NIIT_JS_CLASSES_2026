function greet() {
  alert("Hello world");
  console.log("Hello world");
}

greet();

//function with parameters
function greeting(name) {
  alert(`Hello ${name}`);
  console.log(`Hello ${name}`);
}
greeting("Juwon");

function addTwoNumbers(x, y) {
  console.log(x + y);
}
addTwoNumbers(10, 20);
addTwoNumbers(2, 3);
addTwoNumbers(25, 30);

//arrow functions
const arrFunc = (name, course) => {
  console.log(`My name is ${name} and i am taking ${course}`);
};
arrFunc("Ife", "Javascript");

const getGrade = (score) => {
  if (score >= 70) {
    console.log(`With your score of ${score} , your grade is A`);
  } else if (score >= 60) {
    console.log(`With your score of ${score} , your grade is B`);
  } else if (score >= 50) {
    console.log(`With your score of ${score} , your grade is C`);
  } else {
    console.log("Please retake the exams");
  }  
};
getGrade(20)
getGrade(60)
getGrade(15 )