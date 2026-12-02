
// // //methods 
// // /*toUpperCase
// //  * toLowerCase
// // trim
// //  */
// // let textString = " Hello World "
// // let caps = textString.toUpperCase()
// // let lows = textString.toLowerCase()
// // let fullLen = textString.length
// // let trimmedStart = textString.trimStart()
// // let trimmedEnd = textString.trimEnd()
// // let trimmed = textString.trim()
// // let trimmedLen = trimmed.length
// // let searchStr = textString.includes("Esther")
// // console.log(trimmedStart)
// // console.log(trimmedEnd)
// // console.log(searchStr)
// // console.log(caps)
// // console.log(lows)
// // console.log(fullLen)
// // console.log(trimmed)
// // console.log(trimmedLen)

// // let firstName = "Adina"
// // let lastName = "Joe"
// // let fullName = firstName + lastName
// // let sentence = `Her first name is ${firstName} and her last name is ${lastName}`
// // console.log(fullName)
// // console.log(sentence)


// // let signUpPassword = "Esther1234 "
// // let savedPassword = signUpPassword.trim()
// // let signInPassword = "Esther1234 "
// // if(savedPassword === signInPassword){
// //     console.log("Success")
// // }else{
// //     console.log("Failed")
// // }

// let fullName = "Esther Uzoma Ogbu"
// let firstName = fullName.slice(0,6)
// let lastName = fullName.slice(-4)
// let middleAndLastName = fullName.slice(7)
// let middleName = fullName.substring(7 , 12)
// console.log(firstName)
// console.log(lastName)
// console.log(middleAndLastName)
// console.log(middleName)

// let article = "Esther is a woman , Esther loves reading , Esther can teach"
// let replacing = article.replace("Esther" , "She")
// let replacingAll = article.replaceAll("Esther","She")
// let cutString = article.slice(20)
// let replaceSome = cutString.replaceAll("Esther" , "She")
// console.log(replaceSome)
// console.log(replacing)
// console.log(replacingAll)

// let christmasCheer = "Ho"
// let repeatCheer = christmasCheer.repeat(3)
// console.log(repeatCheer)

// //split , join concat
// const myFullName = "Esther-Uzoma-Ogbu"
// let commaSplit = myFullName.split(",")
// let spaceSplit = myFullName.split(" ")
// let dashSplit = myFullName.split("-")
// console.log(commaSplit)
// console.log(spaceSplit) 
// console.log(dashSplit)

// let newString = "She is a nice girl but she can be mean sometimes"
// let splitString = newString.split(" ")
// let joinString = splitString.join("-")
// console.log(splitString)
// console.log(joinString)

let panlidromeWord = "madam"
let reverseString = panlidromeWord.split("").reverse().join("")

if(panlidromeWord === reverseString){  
    console.log("This is a panlidrome")
}else{
    console.log("This is not a panlidrome")
}
console.log(reverseString)


function panlidrome(Word){
    let reverse = Word.split("").reverse().join("")

    if (Word === reverse){
        console.log("This is a panlidrome")
    }else{
        console.log("This is not a panlidrome")
    }
        console.log(reverse)
}
panlidrome("madam")
panlidrome("esther")

