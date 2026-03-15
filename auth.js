function register(){

let email=document.getElementById("email").value
let password=document.getElementById("password").value

let users=JSON.parse(localStorage.getItem("users"))||[]

users.push({email,password})

localStorage.setItem("users",JSON.stringify(users))

alert("Usuario registrado")

window.location="login.html"

}

function login(){

let email=document.getElementById("email").value
let password=document.getElementById("password").value

let users=JSON.parse(localStorage.getItem("users"))||[]

let user=users.find(u=>u.email===email && u.password===password)

if(user){

alert("Login correcto")

window.location="index.html"

}else{

alert("Usuario incorrecto")

}

}