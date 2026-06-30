const loginBtn = document.getElementById("loginBtn");
const error = document.getElementById("error");

loginBtn.addEventListener("click", login);

async function login() {

    error.textContent = "";

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (username === "" || password === "") {
        error.textContent = "Please enter username and password.";
        return;
    }

    try {

        const response = await fetch("users.json");

        if (!response.ok) {
            throw new Error("Unable to load users.");
        }

        const users = await response.json();

        const user = users.find(u =>
            u.username === username &&
            u.password === password
        );

        if (user) {

            sessionStorage.setItem("loggedInUser", username);

            loginBtn.textContent = "LOADING...";

            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 1200);

        } else {

            error.textContent = "Invalid Username or Password";

            document.querySelector(".login-box").classList.add("shake");

            setTimeout(() => {
                document.querySelector(".login-box").classList.remove("shake");
            }, 500);

        }

    } catch (err) {

        error.textContent = "Error loading users.";

        console.error(err);

    }

}

// Press Enter to Login
document.addEventListener("keydown", function(e){

    if(e.key==="Enter"){
        login();
    }

});