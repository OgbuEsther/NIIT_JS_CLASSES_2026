const checkNumber = (num) => {
  if (num % 2 === 0) {
    console.log("The number is even");
  } else {
    console.log("The number is odd");
  }
};
checkNumber(8);

const checkValue = (number) => {
    if (number > 0){
        console.log("The number is a positive number")
    } else if (number < 0){
        console.log("The number is a negative number")
    } else {
        console.log("The number is zero")
    }
}
 checkNumber(-1)
 checkNumber(0)
 checkNumber(1)