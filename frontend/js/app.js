window.onload = function () {

loadDashboard()

}

function loadDashboard(){

const items=[

{
name:"Chicken Biryani",
restaurant:"Hotel Paradise",
price:220,
platform:"Swiggy",
image:"https://source.unsplash.com/300x200/?biryani",
link:"https://www.swiggy.com"
},

{
name:"Veg Pizza",
restaurant:"Pizza Hut",
price:260,
platform:"Zomato",
image:"https://source.unsplash.com/300x200/?pizza",
link:"https://www.zomato.com"
},

{
name:"Burger",
restaurant:"Burger King",
price:180,
platform:"Swiggy",
image:"https://source.unsplash.com/300x200/?burger",
link:"https://www.swiggy.com"
},

{
name:"Ice Cream",
restaurant:"Cream Stone",
price:150,
platform:"Zomato",
image:"https://source.unsplash.com/300x200/?icecream",
link:"https://www.zomato.com"
},

{
name:"Milk",
restaurant:"Grocery Store",
price:50,
platform:"Blinkit",
image:"https://source.unsplash.com/300x200/?milk",
link:"https://blinkit.com"
},

{
name:"Groceries",
restaurant:"BigBasket Store",
price:500,
platform:"BigBasket",
image:"https://source.unsplash.com/300x200/?groceries",
link:"https://www.bigbasket.com"
}

]

displayResults(items,"dashboard")

}

async function searchFood(){

let food=document.getElementById("foodInput").value

if(food==""){
alert("Enter food item")
return
}

let response=await fetch(
"http://127.0.0.1:8000/search?food="+food
)

let data=await response.json()

displayResults(data.results,"results")

}

function displayResults(items,containerId){

let container=document.getElementById(containerId)

container.innerHTML=""

items.forEach(item=>{

let card=document.createElement("div")

card.className="card"

card.innerHTML=`

<img src="${item.image}">

<h3>${item.name}</h3>

<p>${item.restaurant}</p>

<p class="price">₹${item.price}</p>

<p>${item.platform}</p>

`

card.onclick=function(){

localStorage.setItem("product",JSON.stringify(item))

window.location="product.html"

}

container.appendChild(card)

})

}