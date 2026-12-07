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
