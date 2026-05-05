document.querySelector("form").addEventListener("submit", function(login) {
    login.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let errorMsg = document.getElementById("errorMsg");

    //simple validation
    if(username === "" || password === ""){
        errorMsg.textContent = "Please Fill All Fields!";
        return;
    }
    if(username === "admin" && password === "1234") {
        errorMsg.textContent = "Login Successful!";

        setTimeout (() => {
            window.location.href = "todo.html"; // next page
        }, 1000);
       
    } else {
        errorMsg.textContent = "Invalid username or password";
       
    }
});