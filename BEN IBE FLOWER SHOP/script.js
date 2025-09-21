document.addEventListener('DOMContentLoaded', () => {
  // Ensure smooth scrolling across the page
  const btnCTA = document.querySelector('.btn-cta');
  if (btnCTA) {
    btnCTA.addEventListener('click', (event) => {
      event.preventDefault();
      // Scroll to the Products section (or wherever you want to scroll to)
      document.querySelector('section').scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  }
});




// Add to cart functionality
function addToCart(productName, price) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  
  // Check if the product is already in the cart
  const productIndex = cart.findIndex(item => item.name === productName);
  if (productIndex === -1) {
    cart.push({ name: productName, price: price, quantity: 1 });
  } else {
    cart[productIndex].quantity++;
  }

  // Save updated cart to localStorage
  localStorage.setItem('cart', JSON.stringify(cart));

  alert(`${productName} has been added to your cart!`);
}

// View cart functionality
function viewCart() {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  
  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  let cartDetails = "Your Cart:\n\n";
  let total = 0;
  
  cart.forEach(item => {
    cartDetails += `${item.name} - ₱${item.price} x ${item.quantity}\n`;
    total += item.price * item.quantity;
  });

  cartDetails += `\nTotal: ₱${total}`;

  alert(cartDetails);
}

// Search products functionality
function searchProducts() {
  const searchInput = document.getElementById('search').value.toLowerCase();
  const products = document.querySelectorAll('.product');
  
  products.forEach(product => {
    const productName = product.querySelector('h3').textContent.toLowerCase();
    if (productName.includes(searchInput)) {
      product.style.display = 'block';
    } else {
      product.style.display = 'none';
    }
  });
}

// Rate product functionality (just for display purposes)
function rateProduct(element) {
  const rating = element.textContent;
  alert(`You rated this product: ${rating}`);
}
