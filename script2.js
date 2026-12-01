function onlyNumbers() {

    let phone = document.getElementById("phone");

    phone.value = phone.value.replace(/[^0-9]/g, "");

}

function validateForm() {
    
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;

    document.getElementById("nameError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("phoneError").innerHTML = "";

    let valid = true;

    if(name == ""){
        document.getElementById("nameError").innerHTML = "Enter your name";
        valid = false;
    }

    if(email == ""){
    document.getElementById("emailError").innerHTML = "Enter your email";
    valid = false;
    }
    else if(!email.endsWith("@gmail.com")){
    document.getElementById("emailError").innerHTML = "Enter a valid Gmail address";
    valid = false;
    }

    if(phone == ""){
        document.getElementById("phoneError").innerHTML = "Enter your phone number";
        valid = false;
    }
    else if(phone.length != 10){
        document.getElementById("phoneError").innerHTML = "Phone number must be 10 digits";
        valid = false;
    }

    if(valid){
        window.location.href = "quiz.html";
    }

}