function scrollToProducts() {
    document.getElementById("products").scrollIntoView();
}

function showDetails(type) {
    let text = "";

    if (type === "gauze") {
        text = "100% cotton, breathable, used for wound dressing.";
    }
    else if (type === "crepe") {
        text = "Elastic bandage for pain relief & swelling control.";
    }
    else if (type === "gloves") {
        text = "Latex gloves, strong, comfortable, hygienic use.";
    }

    document.getElementById("popupText").innerText = text;
    document.getElementById("popup").style.display = "block";
}
function addToCart(product) {
    alert(product + " added to cart");
}

/* LOGIN */
function openLogin() {
    document.getElementById("loginPopup").style.display = "block";
}

function closeLogin() {
    document.getElementById("loginPopup").style.display = "none";
}

/* TABS */
function showTab(type) {

    let content = document.getElementById("orderContent");

    if(type === "pending"){
        content.innerHTML = "<h3>No pending orders</h3>";
    }
    else if(type === "completed"){
        content.innerHTML = "<h3>No completed orders</h3>";
    }
    else{
        content.innerHTML = "<h3>No failed orders</h3>";
    }

    let tabs = document.getElementsByClassName("tab");
    for(let t of tabs) t.classList.remove("active");

    event.target.classList.add("active");
}

/* TRACKER */
function track() {
    let id = document.getElementById("trackId").value;
    let result = document.getElementById("result");

    if (id === "") {
        result.innerText = "Please enter tracking ID";
    } else {
        result.innerText = "Tracking ID " + id + " is in transit 🚚";
    }
}
function goToCart(name, price) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({name: name, price: price});

    localStorage.setItem("cart", JSON.stringify(cart));

    window.location.href = "cart.html";  // redirect
}
/* REVIEWS */
function addReview() {
    let text = document.getElementById("reviewText").value;

    if (text === "") return;

    let div = document.getElementById("reviews");

    let p = document.createElement("p");
    p.innerText = "⭐️⭐️⭐️⭐️ " + text;

    div.appendChild(p);

    document.getElementById("reviewText").value = "";
}

/* CONTACT */
function sendMsg() {
    document.getElementById("msg").innerText = "Message sent successfully ✅";
}

/* SUPPORT */
function raiseTicket() {
    document.getElementById("ticketMsg").innerText = "Ticket submitted ✅";
}

function toggleSearch() {
    let box = document.getElementById("searchBox");
    box.style.display = (box.style.display === "block") ? "none" : "block";
}

function searchProduct() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let products = document.getElementsByClassName("product-item");

    for (let i = 0; i < products.length; i++) {
        let text = products[i].innerText.toLowerCase();

        if (text.includes(input)) {
            products[i].style.display = "block";
        } else {
            products[i].style.display = "none";
        }
    }
}

function goHome() {
    window.location.href = "index.html";
}

function goHome() {
    window.location.href = "index.html";
}

function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({ name, price });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Added to Cart");
}

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let isLogin = localStorage.getItem("login");

window.onload = function () {
    showCart();
};

function showCart() {
    let container = document.getElementById("cartItems");
    let empty = document.getElementById("emptyCart");

    if (cart.length === 0) {
        empty.style.display = "block";
        return;
    }

    empty.style.display = "none";

    cart.forEach((item, index) => {
        container.innerHTML += `
            <div class="item">
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });
}
document.querySelectorAll('.dropdown').forEach(d => {
    d.addEventListener('mouseenter', () => {
        d.querySelector('.dropdown-content').style.display = 'block';
    });
    d.addEventListener('mouseleave', () => {
        d.querySelector('.dropdown-content').style.display = 'none';
    });
});
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}

function goHome() {
    window.location.href = "index.html";
}

function placeOrder() {
    if (!isLogin) {
        document.getElementById("loginPopup").style.display = "block";
    } else {
        alert("Order Placed Successfully");
        localStorage.removeItem("cart");
        location.reload();
    }
}

function closeLogin() {
    document.getElementById("loginPopup").style.display = "none";
}

function login() {
    let mobile = document.getElementById("mobile").value;

    if (mobile.length < 10) {
        alert("Enter valid number");
        return;
    }

    localStorage.setItem("login", true);
    alert("Login Success");
    closeLogin();
}
function closePopup() {
    document.getElementById("popup").style.display = "none";
}