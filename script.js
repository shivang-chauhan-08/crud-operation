let products = JSON.parse(localStorage.getItem('products')) || [];

const saveBtn = document.getElementById("saveProductBtn");
const tableBody = document.getElementById("productTableBody");
let editProductId = null;

const filterInput = document.getElementById("filterInput");
const sortSelect = document.getElementById("sortSelect");

saveBtn.addEventListener("click", () => {
    const productId = document.getElementById("productId").value.trim();
    const productName = document.getElementById("productName").value.trim();
    const productImage = document.getElementById("productImage").value.trim();
    const productPrice = document.getElementById("productPrice").value.trim();
    const productDescription = document.getElementById("productDescription").value.trim();

    if (!productName || !productId || !productPrice) {
        alert("Please fill all the fields.");
        return;
    }

    if (editProductId === null) {
        if (products.some(p => p.productId == productId)) {
            alert("Product ID already exists");
            return;
        }

        if(productPrice <= 0){
            alert("Price Cannot be Zero or Negative");
            return;
        }

        const newProduct = {
            productId: Number(productId),
            productName,
            productImage,
            productPrice: Number(productPrice),
            productDescription
        };

        products.push(newProduct);        
    }
    else {
        const index = products.findIndex(p => p.productId === editProductId);

        products[index] = {
            productId: Number(productId),
            productName,
            productImage,
            productPrice: Number(productPrice),
            productDescription
        };

        editProductId = null;
        saveBtn.textContent = "Create";
    }

    localStorage.setItem("products", JSON.stringify(products));
    renderProducts();

    document.querySelector("form").reset();

    const modal = bootstrap.Modal.getInstance(document.getElementById("createProductModal"));
    modal.hide();
});

function renderProducts(data = products) {
    tableBody.innerHTML = "";

    data.forEach(product => {
        tableBody.innerHTML += `
            <tr>
                <td>${product.productId}</td>
                <td>${product.productName}</td>
                <td><img src="${product.productImage}" width="50" /></td>
                <td>${product.productPrice}</td>
                <td>${product.productDescription}</td>
                <td>
                    <button class="btn btn-danger" onClick="deleteProduct(${product.productId})">
                        <i class="bi bi-trash"></i>
                    </button>
                    <button class="btn btn-warning" onClick="editProduct(${product.productId})">
                        <i class="bi bi-pencil"></i>
                    </button>
                </td>
            </tr>
        `;
    });
}

function deleteProduct(id) {
    if(confirm("Are you sure you want to delete this product?")){
        products = products.filter(p => p.productId !== id);
        localStorage.setItem("products", JSON.stringify(products));
        renderProducts();
    }
}

function editProduct(id) {
    const product = products.find(p => p.productId === id);

    document.getElementById("productId").value = product.productId;
    document.getElementById("productName").value = product.productName;
    document.getElementById("productImage").value = product.productImage;
    document.getElementById("productPrice").value = product.productPrice;
    document.getElementById("productDescription").value = product.productDescription;

    editProductId = id;

    saveBtn.textContent = "Update";

    const modal = new bootstrap.Modal(document.getElementById("createProductModal"));
    modal.show();
}

// filter by id
filterInput.addEventListener("input", () => {
  const value = filterInput.value.trim();

  if (!value) {
    renderProducts(products);
    return;
  }

  const filtered = products.filter(p =>
    p.productId.toString().includes(value)
  );

  renderProducts(filtered);
});

// sort
sortSelect.addEventListener("change", () => {
  const value = sortSelect.value;

  let sortedProducts = [...products];

  if (value === "id") {
    sortedProducts.sort((a, b) => a.productId - b.productId);
  }

  if (value === "name") {
    sortedProducts.sort((a, b) =>
      a.productName.localeCompare(b.productName)
    );
  }

  if (value === "priceLowHigh") {
    sortedProducts.sort((a, b) => a.productPrice - b.productPrice);
  }

  if (value === "priceHighLow") {
    sortedProducts.sort((a, b) => b.productPrice - a.productPrice);
  }

  renderProducts(sortedProducts);
});

renderProducts();