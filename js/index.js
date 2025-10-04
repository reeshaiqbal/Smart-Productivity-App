const Username = document.getElementById("User-name");
const Password = document.getElementById("Pass-word");
const Forgotpassword = document.getElementById("Forgot-password");
const Signin = document.getElementById("Sign-in");
const Signup = document.getElementById("Sign-up")
const Createaccount= document.getElementById("Create-account");

Signin.addEventListener("click", ()=>{
    const User = Username.value.trim();
    const Pass = Password.value.trim();
    if(!User || !Pass){
        alert("Please fill both fields")
        return
    }
const signuparray = JSON.parse(localStorage.getItem('signuparray')) || [];
const found = signuparray.find(u => u.Firstnamevalue === User && u.Passwordvalue === Pass);
if (!found) {
    alert("Username or password is incorrect");
    return;
}
    const loginarray = JSON.parse(localStorage.getItem('loginarray')) || [];
    loginarray.push(User, Pass);
    localStorage.setItem('loginarray', JSON.stringify(loginarray));
    localStorage.setItem("currentUser", JSON.stringify(User));
    document.location.href = "home.html"; 
});

Createaccount.addEventListener("click", ()=>{
    document.location.href = "signup.html"
});

Signup.addEventListener("click", ()=>{
    document.location.href = "signup.html"
})

