// Inventory Data
let products = JSON.parse(localStorage.getItem("inventory")) || [];

// Display products when page loads
displayProducts();

// Add Product
function addProduct() {

    let name = document.getElementById("name").value.trim();
    let category = document.getElementById("category").value.trim();
    let qty = parseInt(document.getElementById("qty").value);
    let price = parseFloat(document.getElementById("price").value);

    if(name=="" || category=="" || isNaN(qty) || isNaN(price)){
        alert("Please fill all fields.");
        return;
    }

    products.push({
        name:name,
        category:category,
        qty:qty,
        price:price
    });

    saveData();
    clearForm();
    displayProducts();
}

// Show Products
function displayProducts(){

    let table=document.getElementById("tableBody");

    table.innerHTML="";

    let totalUnits=0;
    let totalValue=0;

    products.forEach((p,index)=>{

        totalUnits+=p.qty;
        totalValue+=p.qty*p.price;

        table.innerHTML+=`

        <tr>

        <td>${p.name}</td>

        <td>${p.category}</td>

        <td>

        <button class="qtyBtn" onclick="changeQty(${index},-1)">-</button>

        ${p.qty}

        <button class="qtyBtn" onclick="changeQty(${index},1)">+</button>

        </td>

        <td>SAR ${p.price.toLocaleString()}</td>

        <td>SAR ${(p.qty*p.price).toLocaleString()}</td>

        <td class="action">

        <button class="edit" onclick="editProduct(${index})">Edit</button>

        <button class="delete" onclick="deleteProduct(${index})">Delete</button>

        </td>

        </tr>

        `;
    });

    document.getElementById("products").innerHTML=products.length;

    document.getElementById("units").innerHTML=totalUnits;

    document.getElementById("value").innerHTML=totalValue.toLocaleString();

}

// Delete
function deleteProduct(index){

    if(confirm("Delete this product?")){

        products.splice(index,1);

        saveData();

        displayProducts();

    }

}

// Edit
function editProduct(index){

    let p=products[index];

    document.getElementById("name").value=p.name;

    document.getElementById("category").value=p.category;

    document.getElementById("qty").value=p.qty;

    document.getElementById("price").value=p.price;

    products.splice(index,1);

    saveData();

    displayProducts();

}

// Search
function searchProduct(){

    let text=document.getElementById("search").value.toLowerCase();

    let rows=document.querySelectorAll("#tableBody tr");

    rows.forEach(row=>{

        row.style.display=row.innerText.toLowerCase().includes(text) ? "" : "none";

    });

}

// Increase / Decrease Qty
function changeQty(index,value){

    products[index].qty+=value;

    if(products[index].qty<0)
        products[index].qty=0;

    saveData();

    displayProducts();

}

// Save Local Storage
function saveData(){

    localStorage.setItem("inventory",JSON.stringify(products));

}

// Clear Form
function clearForm(){

    document.getElementById("name").value="";

    document.getElementById("category").value="";

    document.getElementById("qty").value="";

    document.getElementById("price").value="";

}
