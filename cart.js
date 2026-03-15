let cart = JSON.parse(localStorage.getItem("cart")) || []

function addToCart(name,price){

cart.push({name,price})

localStorage.setItem("cart",JSON.stringify(cart))

alert("Producto agregado")

}

function displayCart(){

let list = document.getElementById("cart")

if(!list) return

list.innerHTML=""

cart.forEach(item=>{

let li=document.createElement("li")

li.textContent=item.name+" - $"+item.price

list.appendChild(li)

})

}

displayCart()