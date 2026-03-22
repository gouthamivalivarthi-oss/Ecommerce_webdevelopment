let cart = [];

function addToCart(product){
cart.push(product);
alert(product + " added to cart");
localStorage.setItem("cart", JSON.stringify(cart));
}

function displayCart(){
let cartItems = JSON.parse(localStorage.getItem("cart"));
let list = document.getElementById("cartItems");

if(cartItems){
cartItems.forEach(item=>{
let li = document.createElement("li");
li.textContent = item;
list.appendChild(li);
});
}
}