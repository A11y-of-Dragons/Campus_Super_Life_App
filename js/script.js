
let mainMenuButton = document.getElementById("main-button")


//this is the logic to verify if the user put in a 'grace.edu' email, and to take them to the 
// dashboard page:
mainMenuButton.addEventListener("click", function() {
    var emailCheck = document.getElementById("Main-menu").value
    console.log("Button clicked")
    if (emailCheck.endsWith("@grace.edu")){
    window.location.href = "dashboard.html" }
});