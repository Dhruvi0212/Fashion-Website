// Login

function loginUser() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(email === "admin@gmail.com" && password === "12345"){
        localStorage.setItem("loggedIn", "true");
        alert("Login Successful!");
        window.location.href = "index.html";
    }
    else{
        alert("Invalid Email or Password");
    }
}

// Logout

function logoutUser() {
    localStorage.removeItem("loggedIn");
    alert("Logged Out");
    window.location.href = "login.html";
}