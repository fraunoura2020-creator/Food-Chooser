const foods = [
    "🍕 Pizza",
    "🍔 Burger",
    "🍗 Fried Chicken",
    "🍣 Sushi",
    "🍜 Ramen",
    "🌮 Tacos",
    "🥗 Salad",
    "🍝 Pasta",
    "🥪 Sandwich",
    "🍟 French Fries",
    "🥙 Shawarma",
    "🌭 Hot Dog",
    "🍩 Donut",
    "🥞 Pancakes",
    "🍦 Ice Cream"
];

function pickFood(){

    let randomNumber = Math.floor(Math.random() * foods.length);

    document.getElementById("food").innerHTML = foods[randomNumber];

}