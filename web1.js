
let themeBtn = document.getElementById("themeBtn");

// Select membership plan
function selectPlan(plan) {
    document.getElementById("result").innerHTML =
        "You selected the " + plan + " Membership Plan!";
}

// Dark and light mode
themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "Light Mode";
    } else {
        themeBtn.textContent = "Dark Mode";
    }

});
