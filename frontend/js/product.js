let item = JSON.parse(localStorage.getItem("product"))

document.getElementById("product").innerHTML=`

<img src="${item.image}" width="300">

<h2>${item.name}</h2>

<p>${item.restaurant}</p>

<p>₹${item.price}</p>

<p>${item.platform}</p>

`

function orderItem(){

window.open(item.link,"_blank")

}