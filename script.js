
const products = [
    { name: "Classic Monai", price: 50 },
    { name: "Loaf Bread", price: 60 },
    { name: "Sliced Round", price: 30 },
    { name: "Ube", price: 60 },
    { name: "Mongo", price: 60 },
    { name: "Cheese Bread", price: 45 },
    { name: "Ube Delight", price: 30 },
    { name: "Mongo Delight", price: 30 },
    { name: "Cheese Delight", price: 30 }
];

// Philippine Peso formatter
const peso = amount => "₱" + amount.toFixed(2);

// Display all products
function loadProducts() {
    const list = document.getElementById("productList");

    list.innerHTML = "";

    products.forEach((product, index) => {
        list.innerHTML += `
            <tr>
                <td>${product.name}</td>

                <td>
                    ₱${product.price.toFixed(2)}
                </td>

                <td>
                    <input
                        type="number"
                        min="0"
                        step="1"
                        placeholder="Qty"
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

// Calculate subtotals and grand total
function calculateTotal() {
    let grandTotal = 0;
    let totalItems = 0;

    products.forEach((product, index) => {

        const input = document.getElementById("qty" + index);

        // Empty input automatically counts as zero
        const quantity = input.value === ""
            ? 0
            : Number(input.value);

        // Validate quantity
        if (!Number.isSafeInteger(quantity) || quantity < 0) {
            document.getElementById("subtotal" + index)
                .textContent = "Invalid";
            return;
        }

        // Calculate subtotal
        const subtotal = product.price * quantity;

        // Add to totals
        grandTotal += subtotal;
        totalItems += quantity;

        // Display subtotal
        document.getElementById("subtotal" + index)
            .textContent = peso(subtotal);
    });

    // Display grand total
    document.getElementById("grandTotal").textContent =
        peso(grandTotal);

    // Display total number of products
    document.getElementById("totalItems").textContent =
        totalItems.toLocaleString();
}

// Reset all quantities
function resetCalculator() {

    products.forEach((product, index) => {
        document.getElementById("qty" + index).value = "";
    });

    calculateTotal();
}

// Start calculator
loadProducts();
calculateTotal();
