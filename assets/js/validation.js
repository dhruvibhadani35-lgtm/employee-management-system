function validateForm() {

    let firstName = document.getElementById("firstName").value.trim();

    let lastName = document.getElementById("lastName").value.trim();

    let email = document.getElementById("email").value.trim();

    let mobile = document.getElementById("mobile").value.trim();

    let department = document.getElementById("department").value;

    let joiningDate = document.getElementById("joiningDate").value;

    let gender = document.querySelector('input[name="gender"]:checked');

    let profileImage = document.getElementById("profileImage").files[0];

    if(firstName==""){
        alert("Enter First Name");
        return false;
    }

    if(lastName==""){
        alert("Enter Last Name");
        return false;
    }

    if(email==""){
        alert("Enter Email");
        return false;
    }

    let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!email.match(emailPattern)){
        alert("Invalid Email");
        return false;
    }

    if(mobile.length!=10){
        alert("Mobile Number Must Be 10 Digits");
        return false;
    }

    if(!gender){
        alert("Select Gender");
        return false;
    }

    if(department==""){
        alert("Select Department");
        return false;
    }

    if(joiningDate==""){
        alert("Select Joining Date");
        return false;
    }

    if(!profileImage){
        alert("Upload Profile Photo");
        return false;
    }

    return true;

}