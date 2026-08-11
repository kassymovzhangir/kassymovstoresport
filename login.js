function login(){
    document.getElementById("openlog").style.display = "flex";
}
function closeLog(){
    document.getElementById("openlog").style.display = "none";
}


function checkLogin(){
    let email = document.getElementById("emaildlog").value;
    let password = document.getElementById("passwordlog").value;

    if (email === "admin@gmail.com" && password === "12345"){
        alert("Добро пожаловать")
    }
    else if (email === "kassymovz@bk.ru" && password === "Jangir2006"){
        alert("Добро пожаловать")
    }
    else if(email === "usergoal@bk.ru" && password === "99909"){
        alert("Добро пожаловать")
    }
    else if(email == "zhangirkassymov2006@gmail.com" && password === "Jangir20067!"){
        alert("Добро пожалолвать")
    }
    else if(email === "sosym@gamil.com" && password === "15678"){
        alert("Добро пожаловать")
    }
    else{
        alert("Неверный пароль  и логин")
    }
}