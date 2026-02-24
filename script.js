document.addEventListener("DOMContentLoaded", function () {

    /* =============================
       SESSION STORAGE - SHOPPING CART
    ============================== */

    function getCart() {
        return JSON.parse(sessionStorage.getItem("cart")) || [];
    }

    function saveCart(cart) {
        sessionStorage.setItem("cart", JSON.stringify(cart));
    }

    function addToCart(itemName) {
        let cart = getCart();
        cart.push(itemName);
        saveCart(cart);
        alert(itemName + " added to cart.");
    }

    function viewCart() {
        let cart = getCart();
        if (cart.length === 0) {
            alert("Your cart is empty.");
        } else {
            alert("Items in Cart:\n\n" + cart.join("\n"));
        }
    }

    function clearCart() {
        sessionStorage.removeItem("cart");
        alert("Cart cleared.");
    }

    /* =============================
       ADD TO CART BUTTONS
    ============================== */

    const addButtons = document.querySelectorAll(".add-to-cart");
    addButtons.forEach(function(button) {
        button.addEventListener("click", function () {
            const itemName = button.parentElement.querySelector("p").innerText;
            addToCart(itemName);
        });
    });

    /* =============================
       VIEW CART BUTTON
    ============================== */

    const viewCartBtn = document.getElementById("viewCartBtn");
    if (viewCartBtn) {
        viewCartBtn.addEventListener("click", viewCart);
    }

    /* =============================
       CLEAR / PROCESS ORDER
    ============================== */

    const clearCartBtn = document.getElementById("clearCartBtn");
    if (clearCartBtn) {
        clearCartBtn.addEventListener("click", clearCart);
    }

    const processOrderBtn = document.getElementById("processOrderBtn");
    if (processOrderBtn) {
        processOrderBtn.addEventListener("click", function () {
            clearCart();
            alert("Thank you for your order.");
        });
    }

    /* =============================
       LOCAL STORAGE - CONTACT FORM
    ============================== */

    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            if (!contactForm.checkValidity()) return;

            e.preventDefault();

            const formData = {
                name: document.getElementById("name").value,
                email: document.getElementById("email").value,
                orderType: document.getElementById("orderType").value,
                message: document.getElementById("message").value
            };

            localStorage.setItem("customerOrder", JSON.stringify(formData));

            alert("Your order information has been saved.");
            contactForm.reset();
        });
    }

});