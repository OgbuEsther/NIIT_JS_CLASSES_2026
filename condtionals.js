const userName = "Esther";
const password = "12345";

if (userName === "Esther" && password === "1234") {
  console.log("Login successful");
} else if (userName === "Esther" && password !== "1234") {
  console.log("Invalid password");
} else if (userName !== "Esther" && password === "1234") {
  console.log("Invalid userName");
} else {
  console.log("Login failed!");
}
