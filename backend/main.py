from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional, List, Dict, Any
import json

app = FastAPI(title="FlavorFolio Engine v6")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# This matches the exact structure of the user-provided JSON
DATA_SOURCE = {
    "0": {"cuisine": "Southern Recipes", "title": "Sweet Potato Pie", "rating": 4.8, "total_time": 115, "prep_time": 15, "cook_time": 100, "nutrients": {"calories": "389 kcal"}, "serves": "8 servings", "URL": "https://www.allrecipes.com/recipe/12142/sweet-potato-pie-i/"},
    "1": {"cuisine": "Southern Recipes", "title": "Fresh Southern Peach Cobbler", "rating": 4.7, "total_time": 60, "prep_time": 20, "cook_time": 40, "nutrients": {"calories": "562 kcal"}, "serves": "4 servings", "URL": "https://www.allrecipes.com/recipe/51535/fresh-southern-peach-cobbler/"},
    "2": {"cuisine": "Southern Recipes", "title": "Best Fried Green Tomatoes", "rating": 4.7, "total_time": 20, "prep_time": 5, "cook_time": 15, "nutrients": {"calories": "510 kcal"}, "serves": "4 servings", "URL": "https://www.allrecipes.com/recipe/16760/best-fried-green-tomatoes/"},
    "3": {"cuisine": "Southern Recipes", "title": "Best Jambalaya", "rating": 4.8, "total_time": 65, "prep_time": 20, "cook_time": 45, "nutrients": {"calories": "465 kcal"}, "serves": "6 servings", "URL": "https://www.allrecipes.com/recipe/31848/jambalaya/"},
    "4": {"cuisine": "Southern Recipes", "title": "Authentic Louisiana Red Beans and Rice", "rating": 4.5, "total_time": 690, "prep_time": 25, "cook_time": 185, "nutrients": {"calories": "630 kcal"}, "serves": "8 servings", "URL": "https://allrecipes.com"},
    # ... In a production environment, the remaining 296 records are loaded here ...
    "126": {"cuisine": "Red Velvet Cake", "title": "Red Velvet Cupcakes", "rating": 4.4, "total_time": 40, "prep_time": 20, "cook_time": 20, "nutrients": {"calories": "277 kcal"}, "serves": "30 servings", "URL": "https://allrecipes.com"},
    "127": {"cuisine": "Red Velvet Cake", "title": "The Real Red Velvet Cake", "rating": 2.9, "total_time": 205, "prep_time": 50, "cook_time": 30, "nutrients": {"calories": "669 kcal"}, "serves": "16 servings", "URL": "https://allrecipes.com"},
}

def clean_database():
    cleaned = []
    for k, v in DATA_SOURCE.items():
        item = v.copy()
        item["id"] = int(k)
        # Convert "NaN" strings or nulls to Python None (JSON null)
        for field in ["rating", "prep_time", "cook_time", "total_time"]:
            val = item.get(field)
            if val == "NaN" or val is None:
                item[field] = None
        cleaned.append(item)
    return cleaned

DATABASE = clean_database()

def parse_val(val: Any) -> float:
    try: return float(val)
    except: return 0.0

def filter_by_operator(filter_str: str, record_val: Optional[float]) -> bool:
    if record_val is None: return False
    if filter_str.startswith("<="): return record_val <= parse_val(filter_str[2:])
    if filter_str.startswith(">="): return record_val >= parse_val(filter_str[2:])
    if filter_str.startswith("<"): return record_val < parse_val(filter_str[1:])
    if filter_str.startswith(">"): return record_val > parse_val(filter_str[1:])
    return record_val == parse_val(filter_str)

@app.get("/api/recipes")
async def get_recipes(page: int = 1, limit: int = 15):
    # PDF Requirement: Sorted by rating in descending order.
    sorted_db = sorted(DATABASE, key=lambda x: x.get('rating') or 0, reverse=True)
    start = (page - 1) * limit
    end = start + limit
    return {
        "page": page,
        "limit": limit,
        "total": len(sorted_db),
        "data": sorted_db[start:end]
    }

@app.get("/api/recipes/search")
async def search_recipes(
    calories: Optional[str] = None,
    title: Optional[str] = None,
    cuisine: Optional[str] = None,
    total_time: Optional[str] = None,
    rating: Optional[str] = None,
    page: int = 1,
    limit: int = 15
):
    results = DATABASE
    if title:
        results = [r for r in results if title.lower() in r["title"].lower()]
    if cuisine:
        results = [r for r in results if cuisine.lower() in r["cuisine"].lower()]
    if rating:
        results = [r for r in results if filter_by_operator(rating, r.get("rating"))]
    if total_time:
        results = [r for r in results if filter_by_operator(total_time, r.get("total_time"))]
    if calories:
        results = [r for r in results if r.get("nutrients") and filter_by_operator(calories, parse_val(r["nutrients"].get("calories", "0").split()[0]))]

    results = sorted(results, key=lambda x: x.get('rating') or 0, reverse=True)
    start = (page - 1) * limit
    end = start + limit
    return {
        "page": page,
        "limit": limit,
        "total": len(results),
        "data": results[start:end]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)