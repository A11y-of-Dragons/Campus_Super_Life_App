let knight = document.getElementById("knight-button")
let mainMenuButton = document.getElementById("main-button")
let clicks = 0
knight.addEventListener("click", function() {
    console.log("Button clicked")
    clicks++
    let total = 2
    if (clicks === total){
        window.location.href = "Secret_page.html"
   };
});

mainMenuButton.addEventListener("click", function() {
    var emailCheck = document.getElementById("Main-menu").value
    console.log("Button clicked")
    if (emailCheck.endsWith("@grace.edu")){
    window.location.href = "dashboard.html" }
});

// this is the start of me trying to call the APIs for google calendar and google maps
//let answer = fetch("https://calendar.google.com/calendar/u/0/r")
//console.log(answer)
//what I get is an error message

//let pin = fetch("https://www.google.com/maps/place/Grace+College/@41.226358,-85.820443,17z/data=!3m1!4b1!4m6!3m5!1s0x88169da1ffa60fa1:0xf12f549425daef3e!8m2!3d41.226354!4d-85.8178681!16zL20vMDlieHRm?entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D")
//console.log(pin)
//what I get is an error message

// also need to figure out a way for the user to be able to write out things in the Notpad, and 
//I think there is going to be some logic that needs to happen, but I am not sure of what that would 
//look like.