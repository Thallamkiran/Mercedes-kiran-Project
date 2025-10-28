// --- Shared Product Data (Total 15 Vehicles) ---
const PRODUCTS_DATA = [
    // 6 Luxury
    { id: 'g450d', name: "G-Class Adventure SUV", price: 18000000, category: "Luxury", detail: "Unmatched power meets rugged elegance, built for the toughest terrains.", image: 'https://via.placeholder.com/550x300/181a1d/EEEEEE?text=G-Class+SUV' },
    { id: 'gle_lwb', name: "GLE Comfort Cruiser", price: 10500000, category: "Luxury", detail: "Spacious, smart, and ready for the long road with advanced navigation.", image: 'https://via.placeholder.com/550x300/293b4d/EEEEEE?text=GLE+Cruiser' },
    { id: 'c_class', name: "C-Class Executive Sedan", price: 5800000, category: "Luxury", detail: "The benchmark for modern luxury and intelligent driving.", image: 'https://via.placeholder.com/550x300/1e1e1e/c0a040?text=C-Class' },
    { id: 's_class', name: "S-Class Flagship", price: 20000000, category: "Luxury", detail: "The pinnacle of automotive innovation and bespoke comfort.", image: 'https://via.placeholder.com/550x300/000000/EEEEEE?text=S-Class+Flagship' },
    { id: 'cla', name: "CLA Coupe", price: 4500000, category: "Luxury", detail: "A perfect fusion of sporty design and digital intelligence.", image: 'https://via.placeholder.com/550x300/505050/FFFFFF?text=CLA+Coupe' },
    { id: 'gls', name: "GLS Premium SUV", price: 23000000, category: "Luxury", detail: "The S-Class of SUVs, offering ultimate space and refinement.", image: 'https://via.placeholder.com/550x300/3d5c5c/FFFFFF?text=GLS+SUV' },

    // 4 Performance
    { id: 'amg_gt', name: "AMG GT Performance Coupe", price: 25000000, category: "Performance", detail: "Handcrafted 4.0L V8 engine delivering breathtaking speed and handling.", image: 'https://via.placeholder.com/550x300/400000/FFFFFF?text=AMG+GT' },
    { id: 'amg_c63', name: "AMG C 63 S E Performance", price: 22000000, category: "Performance", detail: "Formula 1 technology merged into a compact sports saloon.", image: 'https://via.placeholder.com/550x300/800000/FFFFFF?text=AMG+C63' },
    { id: 'amg_a45', name: "AMG A 45 Hatchback", price: 6800000, category: "Performance", detail: "Compact size, extreme output; the most powerful four-cylinder series.", image: 'https://via.placeholder.com/550x300/990000/FFFFFF?text=AMG+A45' },
    { id: 'sl_roadster', name: "AMG SL Roadster", price: 35000000, category: "Performance", detail: "Iconic convertible luxury redefined by AMG speed and precision.", image: 'https://via.placeholder.com/550x300/cc9900/000000?text=SL+Roadster' },

    // 5 Electric
    { id: 'eqs_sedan', name: "EQS Electric Sedan", price: 16000000, category: "Electric", detail: "Revolutionary electric luxury with a 700km range and zero emissions.", image: 'https://via.placeholder.com/550x300/003366/FFFFFF?text=EQS+Sedan' },
    { id: 'eqa_suv', name: "EQA Compact Electric SUV", price: 6500000, category: "Electric", detail: "Electric urban agility with effortless style and connectivity.", image: 'https://via.placeholder.com/550x300/36454f/FFFFFF?text=EQA+SUV' },
    { id: 'eqe', name: "EQE Electric Executive", price: 12000000, category: "Electric", detail: "Dynamic driving and avant-garde interior in a full-electric package.", image: 'https://via.placeholder.com/550x300/006699/FFFFFF?text=EQE+Electric' },
    { id: 'eqb_suv', name: "EQB Family Electric SUV", price: 7800000, category: "Electric", detail: "Seven-seater versatility meets electric mobility.", image: 'https://via.placeholder.com/550x300/6b8e23/FFFFFF?text=EQB+SUV' },
    { id: 'eqg_suv', name: "EQG Electric G-Wagon", price: 30000000, category: "Electric", detail: "The legendary G-Class, fully electric and supremely capable.", image: 'https://via.placeholder.com/550x300/4f4f4f/FFFFFF?text=EQG+Wagon' },
];

// Initialize/Update products in localStorage
localStorage.setItem('products_catalog', JSON.stringify(PRODUCTS_DATA));


// --- Core Cart and Data Functions ---

function getCart() {
    const cartString = localStorage.getItem('cart');
    return cartString ? JSON.parse(cartString) : [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCounter();
}

function updateCartCounter() {
    const cart = getCart();
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = cart.length; 
    }
}

window.addToCart = function(productId, productName) {
    const cart = getCart();
    cart.push({ id: productId, name: productName });
    saveCart(cart);
    alert(`${productName} added to cart!`);
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    updateCartCounter(); 
});
