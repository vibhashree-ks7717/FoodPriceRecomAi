from swiggy_scraper import search_swiggy
from zomato_scraper import search_zomato

def search_all(food):

    results = []

    results.extend(search_swiggy(food))
    results.extend(search_zomato(food))

    results = sorted(results, key=lambda x: x["price"])

    return results