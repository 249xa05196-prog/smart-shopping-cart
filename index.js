

const products = [
  { id: 1, name: "Laptop", price: 45000, stock: 5 },
  { id: 2, name: "Mouse", price: 500, stock: 10 },
  { id: 3, name: "Keyboard", price: 1500, stock: 8 },
  { id: 4, name: "Monitor", price: 12000, stock: 0 },
  { id: 5, name: "Headphones", price: 2000, stock: 6 }
];

const cart = [];


// TASK 1

console.log("First Product:", products[0]);

console.log("Product Name:", products[0].name);

console.log("Number of Products:", products.length);

const outOfStock = products.filter(
  product => product.stock === 0
);

console.log("Out of stock:", outOfStock[0].name);
// TASK 2

console.log("All Products:");

for (const product of products) {
    console.log(`${product.name} - Rs.${product.price}`);
}
// TASK 3

const productNames = products.map(
    product => product.name
);

console.log("Product Names:", productNames);
// TASK 4

const affordableProducts = products.filter(
    product => product.price <= 2000
);

console.log("Affordable Products:");

for (const product of affordableProducts) {
    console.log(`${product.name} - Rs.${product.price}`);
}
// TASK 5

const findProduct = products.find(
    product => product.id === 3
);

console.log(findProduct);

// Search for ID 100

const missingProduct = products.find(
    product => product.id === 100
);

if (missingProduct === undefined) {
    console.log("Product not found");
} else {
    console.log(missingProduct);
}
// TASK 6

const availableProducts = products.filter(
    product => product.stock > 0
);

console.log("Products in Stock:");

availableProducts.forEach(product => {
    console.log(product.name);
});
// TASK 7

// Object Destructuring

console.log("All Products using Destructuring:");

for (const product of products) {

    const { name, price } = product;

    console.log(`${name} - Rs.${price}`);
}

// Array Destructuring

const [firstProduct, secondProduct] = products;

console.log(
    "First two products:",
    firstProduct.name,
    secondProduct.name
);
// TASK 8

function addToCart(id) {

    // Find product
    const product = products.find(
        product => product.id === id
    );

    // Check product exists
    if (!product) {
        console.log("Product not found");
        return;
    }

    // Check stock
    if (product.stock <= 0) {
        console.log("Out of stock");
        return;
    }

    // Add product to cart
    cart.push({
        id: product.id,
        name: product.name,
        price: product.price
    });

    // Decrease stock
    product.stock--;

    console.log(`${product.name} added to cart.`);
}

// Test the function

addToCart(2);
addToCart(3);
addToCart(4);
addToCart(100);
// TASK 9

function displayCart() {

    console.log("Shopping Cart:");

    cart.forEach(({ name, price }, index) => {

        console.log(
            `${index + 1}. ${name} - Rs.${price}`
        );

    });
}

// Call the function

displayCart();
// TASK 10

function calculateTotal() {

    let total = 0;

    for (const item of cart) {
        total = total + item.price;
    }

    return total;
}

function generateBill() {

    const subtotal = calculateTotal();

    const discount = subtotal * 10 / 100;

    const finalTotal = subtotal - discount;

    console.log("----- FINAL BILL -----");

    console.log("Subtotal: Rs." + subtotal.toFixed(2));

    console.log("Discount (10%): Rs." + discount.toFixed(2));

    console.log("Final total: Rs." + finalTotal.toFixed(2));
}

// Call the function

generateBill();



// 11. push()
products.push({
    id: 6,
    name: "Charger",
    price: 700,
    stock: 12
});
console.log("11. Push:", products);

// 12. pop()
products.pop();
console.log("12. Pop:", products);

// 13. unshift()
products.unshift({
    id: 6,
    name: "Charger",
    price: 700,
    stock: 12
});
console.log("13. Unshift:", products);

// 14. shift()
products.shift();
console.log("14. Shift:", products);

// 15. slice()
let firstThree = products.slice(0, 3);
console.log("15. Slice:", firstThree);
console.log("Original length:", products.length);

// 16. splice()
products.splice(2, 1);
console.log("16. Splice:", products);

// 17. for...in
let mouse = products.find(p => p.name === "Mouse");

console.log("17. Mouse details:");
for (let key in mouse) {
    console.log(key + ": " + mouse[key]);
}

// 18. map()
let discountedProducts = products.map(product => ({
    ...product,
    price: product.price * 0.9
}));

console.log("18. Map - 10% discount:", discountedProducts);

console.log("Original Mouse price:",
    products.find(p => p.name === "Mouse").price);

console.log("Discounted Mouse price:",
    discountedProducts.find(p => p.name === "Mouse").price);
