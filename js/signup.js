const Firstname = document.getElementById("First-name");
const Lastname = document.getElementById("Last-name");
const day = document.getElementById("day");
const month = document.getElementById("month");
const year = document.getElementById("year");
const Mobilenum = document.getElementById("Mobile-num");
const Password = document.getElementById("Pass-word");
const SignUp = document.getElementById("Sign-Up");


SignUp.addEventListener("click", ()=>{
    const Firstnamevalue = Firstname.value.trim();
    const Lastnamevalue = Lastname.value.trim();
    const dayValue = day.value;
    const monthValue = month.value;
    const yearValue = year.value;
    const Mobilenumvalue = Mobilenum.value.trim();
    const Passwordvalue = Password.value.trim();

    const signuparray = JSON.parse(localStorage.getItem('signuparray')) || [];
    const userObject = {
    Firstnamevalue: Firstnamevalue,
    Lastnamevalue: Lastnamevalue,
    dayValue: dayValue,
    monthValue: monthValue,
    yearValue: yearValue,
    Mobilenumvalue: Mobilenumvalue,
    Passwordvalue: Passwordvalue
};

signuparray.push(userObject);
    localStorage.setItem('signuparray', JSON.stringify(signuparray))
    document.location.href= "index.html"
});