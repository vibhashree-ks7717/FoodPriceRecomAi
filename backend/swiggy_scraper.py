import random

def search_swiggy(food):

    base_price = random.randint(40, 200)

    return [
        {
            "name": food.title(),
            "restaurant": "Swiggy Mart",
            "price": base_price,
            "platform": "Swiggy",
            "image": f"https://source.unsplash.com/300x200/?{food}",
            "link": "https://www.swiggy.com"
        },
        {
            "name": f"{food.title()} Fresh Pack",
            "restaurant": "Daily Store",
            "price": base_price + 20,
            "platform": "Swiggy",
            "image": f"https://source.unsplash.com/300x200/?{food}",
            "link": "https://www.swiggy.com"
        },
        {
            "name": f"Premium {food.title()}",
            "restaurant": "Organic Market",
            "price": base_price + 40,
            "platform": "Swiggy",
            "image": f"https://source.unsplash.com/300x200/?{food}",
            "link": "https://www.swiggy.com"
        }
    ]