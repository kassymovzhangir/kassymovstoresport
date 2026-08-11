function openregister(){
    document.getElementById("register").style.display = "flex";
}
function closeReg(){
    document.getElementById("register").style.display = "none";
}

function checkRegister(){
    let name = document.getElementById("nameReg").value;
    let email = document.getElementById("emailreg").value;
    let password = document.getElementById("regPassword").value;
    if(name === "" || email === "" || password === ""){
        alert("Заполните все")
    }
    else{
        alert("Добро пожаловать")
    }
}