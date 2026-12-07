let knight = document.getElementById("knight-button")
let mainMenuButton = document.getElementById("main-button")
let clicks = 0

//this is the logic to verify if the user put in a 'grace.edu' email, and to take them to the 
// dashboard page:
mainMenuButton.addEventListener("click", function() {
    var emailCheck = document.getElementById("Main-menu").value
    console.log("Button clicked")
    if (emailCheck.endsWith("@grace.edu")){
    window.location.href = "dashboard.html" }
});

// this this the code to get the user to the secret page if they click
// the knight icon twice:
knight.addEventListener("click", function() {
    console.log("Button clicked")
    clicks++
    let total = 2
    if (clicks === total){
        window.location.href = "Secret_page.html"
   };
});
