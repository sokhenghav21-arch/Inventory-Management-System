
let productList = [
    {
        name: "Laptop",
        quantity: 10,
        price: 650,
        category: "Electronics"
    },
    {
        name: "Headphones",
        quantity: 25,
        price: 35,
        category: "Electronics"
    },
    {
        name: "T-Shirt",
        quantity: 40,
        price: 12,
        category: "Clothing"
    },
    {
        name: "Jeans",
        quantity: 20,
        price: 25,
        category: "Clothing"
    },
    {
        name: "Milk",
        quantity: 30,
        price: 2,
        category: "Food"
    },
    {
        name: "Bread",
        quantity: 15,
        price: 1.5,
        category: "Food"
    },
    {
        name: "Notebook",
        quantity: 50,
        price: 3,
        category: "Stationery"
    },
    {
        name: "Pen",
        quantity: 100,
        price: 0.5,
        category: "Stationery"
    },
    {
        name: "Backpack",
        quantity: 12,
        price: 20,
        category: "Other"
    }
];

let index = -1;

const productTableBody = document.getElementById("table_body");
const productForm = document.getElementById("productForm");

function renderTable() {
    productTableBody.innerHTML = productList.map((product, index) => {
        let num = index + 1;

        return `
        <tr>
            <td>${num}</td>
            <td>${product.name}</td>
            <td>${product.quantity}</td>
            <td>$${product.price}</td>
            <td>${product.category}</td>
            <td class="btnAction">
                <button class="edit" data-index="${index}">
                    <i class="fa-solid fa-pen"></i>
                </button>
                <button class="delete" data-index="${index}">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </td>
        </tr>
        `;
    }).join("");
}

function handleAddProduct(name, quantity, price, category) {
    productList.push({
        name: name,
        quantity: quantity,
        price: price,
        category: category
    });

    index = -1;
    productForm.reset();
    document.getElementById("name").focus();

    renderTable();
}

productTableBody.addEventListener("click", (event) => {
    if (event.target.closest(".edit")) {
        index = Number(event.target.closest(".edit").dataset.index);

        let product = productList[index];

        document.getElementById("name").value = product.name;
        document.getElementById("quantity").value = product.quantity;
        document.getElementById("price").value = product.price;
        document.getElementById("category").value = product.category;

        document.getElementById("btnSubmit").textContent = "Edit Product";
    }
});

function handleEditProduct(name, quantity, price, category) {
    productList[index].name = name;
    productList[index].quantity = quantity;
    productList[index].price = price;
    productList[index].category = category;

    index = -1;
    productForm.reset();

    document.getElementById("btnSubmit").textContent = "Add Product";

    renderTable();
}

productTableBody.addEventListener("click", (event) => {
    if (event.target.closest(".delete")) {
        index = Number(event.target.closest(".delete").dataset.index);

        productList = productList.filter((product, i) => i !== index);

        index = -1;
        renderTable();
    }
});

productForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const quantity = Number(document.getElementById("quantity").value);
    const price = Number(document.getElementById("price").value);
    const category = document.getElementById("category").value;

    if (index == -1) {
        handleAddProduct(name, quantity, price, category);
    } else {
        handleEditProduct(name, quantity, price, category);
    }
});

renderTable();
