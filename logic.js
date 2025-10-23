function loadProducts() {
    fetch("http://localhost:5000/products")
        .then(res => res.json())
        .then(data => {
            const list = document.getElementById("product-list");
            list.innerHTML = "";
            data.forEach(product => {
                const div = document.createElement("div");
                div.textContent = product.name + " - $" + product.price;
                list.appendChild(div);
            });
        });
}

function addProduct() {
    const name = document.getElementById("name").value;
    const price = document.getElementById("price").value;
    const age = document.getElementById("age").value;

    fetch("http://localhost:5000/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, price, age: Number(age) })
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message || data.error);
        document.getElementById("name").value = "";
        document.getElementById("price").value = "";
        document.getElementById("age").value = "";
        loadProducts();
    });
}

loadProducts();
