function welcomeMessage(){
    alert(
        "WELCOME TO MY PORTOFOLIO WEBSITE!"
    )
}
function validateForm(){
    let name=
    document.getElementById("name").value;
    let message=
    document.getElementById("message").value


if (name ==""|| message ==""){
    alert(
        "please fill in all fields!"
    );
    return false;
 } else{alert(
        "Your form has been filled corectly!"
    );
    return true;}
}