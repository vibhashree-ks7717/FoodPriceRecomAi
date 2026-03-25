import random

def search_zomato(food):

    base_price = random.randint(50, 220)

    return [
        {
            "name": food.title(),
            "restaurant": "Zomato Market",
            "price": base_price,
            "platform": "Zomato",
            "image": f"https://source.unsplash.com/300x200/?{food}",
            "link": "https://www.zomato.com"
        },
        {
            "name": f"{food.title()} Combo",
            "restaurant": "City Grocers",
            "price": base_price + 25,
            "platform": "Zomato",
            "image": f"https://source.unsplash.com/300x200/?{food}",
            "link": "https://www.zomato.com"
        },
        {
            "name": f"Organic {food.title()}",
            "restaurant": "Green Basket",
            "price": base_price + 45,
            "platform": "Zomato",
            "image": f"https://source.unsplash.com/300x200/?{food}",
            "link": "https://www.zomato.com"
        }
    ]