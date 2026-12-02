let arrOfFruits = ["Mango" , "Banana" , "Orange"]
console.log(arrOfFruits[1])
console.log(arrOfFruits.length)
console.log(arrOfFruits.push("Apple"))
console.log(arrOfFruits)
console.log(arrOfFruits.pop())
console.log(arrOfFruits.includes("Banana"))
console.log(arrOfFruits)


//objects
let student = {
  name: "Ada",
  age: 21,
  isEnrolled: true,
  courses: ["HTML", "CSS", "JS"] 
};
console.log(student.name)
console.log(student.age = 22)

//CLASSWORK 
//create a array that holds a shopping list
//create an object for a staff in NIIT

//OPERATORS
let hasID = false
let hasTicket = false
if(hasID && hasTicket){
    console.log("Complete entry")
}else if(hasID || hasTicket){
    console.log("Partial entry")
}else {
    console.log("You are not permitted to enter")
}

console.log(!hasTicket)
console.log(!hasID)