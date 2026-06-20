let count = 0;

function addToCart() {
    count++;
    document.getElementById("count").innerText = count;
    alert("Product added to cart!");
}