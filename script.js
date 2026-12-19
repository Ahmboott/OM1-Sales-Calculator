
const products = [
    { name: "Classic Monai", price: 50 },
    { name: "Loaf Bread", price: 60 },
    { name: "Sliced Round", price: 35 },
    { name: "Ube", price: 60 },
    { name: "Mongo", price: 60 },
    { name: "Cheese Bread", price: 45 },
    { name: "Ube Delight", price: 30 },
    { name: "Mongo Delight", price: 30 },
    { name: "Cheese Delight", price: 30 }
];

const peso = amount =>
    "₱" + amount.toFixed(2);

function loadProducts() {
    const list = document.getElementById("productList");

    products.forEach((product, index) => {
        list.innerHTML += `
            <tr>
                <td>${product.name}</td>
                <td>${peso(product.price)}</td>
                <td>
                    <input
                        type="number"
                        min="0"
                        step="1"
                        value="0"
                        id="qty${index}"
                        oninput="calculateTotal()"
                    >
                </td>
                <td id="subtotal${index}">
                    ₱0.00
                </td>
            </tr>
        `;
    });
}

function calculateTotal() {
    let grandTotal = 0;
    let totalItems = 0;

    products.forEach((product, index) => {
        const input = document.getElementById("qty" + index);
        const quantity = Number(input.value);

        if (!Number.isSafeInteger(quantity) || quantity < 0) {
            document.getElementById("subtotal" + index)
                .textContent = "Invalid quantity";
            return;
        }

        const subtotal = product.price * quantity;

        grandTotal += subtotal;
        totalItems += quantity;

        document.getElementById("subtotal" + index)
            .textContent = peso(subtotal);
    });

    document.getElementById("grandTotal").textContent =
        peso(grandTotal);

    document.getElementById("totalItems").textContent =
        totalItems.toLocaleString();
}

function resetCalculator() {
    products.forEach((product, index) => {
        document.getElementById("qty" + index).value = 0;
    });

    calculateTotal();
}

loadProducts();
calculateTotal();
