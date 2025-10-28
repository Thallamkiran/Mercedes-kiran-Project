// --- Shared Product Data (Total 15 Vehicles) ---
const PRODUCTS_DATA = [
    // 6 Luxury
    // Corrected local image paths
    { id: 'g450d', name: "G-Class Adventure SUV", price: 18000000, category: "Luxury", detail: "Unmatched power meets rugged elegance, built for the toughest terrains.", image: 'adventure_suv.jpg' },
    { id: 'gle_lwb', name: "GLE Comfort Cruiser", price: 10500000, category: "Luxury", detail: "Spacious, smart, and ready for the long road with advanced navigation.", image: 'GLE Comfort Cruiser.jpg' },
    
    // Placeholder paths (if you add local images, update these 5)
    { id: 'c_class', name: "C-Class Executive Sedan", price: 5800000, category: "Luxury", detail: "The benchmark for modern luxury and intelligent driving.", image: 'C-Class Executive Sedans.jpg' },
    { id: 's_class', name: "S-Class Flagship", price: 20000000, category: "Luxury", detail: "The pinnacle of automotive innovation and bespoke comfort.", image: 'S-Class Flagship.jpg' },
    { id: 'cla', name: "CLA Coupe", price: 4500000, category: "Luxury", detail: "A perfect fusion of sporty design and digital intelligence.", image: 'CLA Coupe.webp' },
    { id: 'gls', name: "GLS Premium SUV", price: 23000000, category: "Luxury", detail: "The S-Class of SUVs, offering ultimate space and refinement.", image: 'GLS Premium SUV.jpg' },

    // 4 Performance
    { id: 'amg_gt', name: "AMG GT Performance Coupe", price: 25000000, category: "Performance", detail: "Handcrafted 4.0L V8 engine delivering breathtaking speed and handling.", image: 'AMG GT Performance Coupe.jpg' },
    { id: 'amg_c63', name: "AMG C 63 S E Performance", price: 22000000, category: "Performance", detail: "Formula 1 technology merged into a compact sports saloon.", image: 'AMG C 63 S E Performance.jpg' },
    { id: 'amg_a45', name: "AMG A 45 Hatchback", price: 6800000, category: "Performance", detail: "Compact size, extreme output; the most powerful four-cylinder series.", image: 'MG A 45 Hatchback.jpg' },
    { id: 'sl_roadster', name: "AMG SL Roadster", price: 35000000, category: "Performance", detail: "Iconic convertible luxury redefined by AMG speed and precision.", image: 'AMG SL Roadster.jpeg' },

    // 5 Electric
    { id: 'eqs_sedan', name: "EQS Electric Sedan", price: 16000000, category: "Electric", detail: "Revolutionary electric luxury with a 700km range and zero emissions.", image: 'EQS Electric Sedan.jpg' },
    { id: 'eqa_suv', name: "EQA Compact Electric SUV", price: 6500000, category: "Electric", detail: "Electric urban agility with effortless style and connectivity.", image: 'EQA Compact Electric SUV.avif' },
    { id: 'eqe', name: "EQE Electric Executive", price: 12000000, category: "Electric", detail: "Dynamic driving and avant-garde interior in a full-electric package.", image: 'EQE Electric Executive.avif' },
    { id: 'eqb_suv', name: "EQB Family Electric SUV", price: 7800000, category: "Electric", detail: "Seven-seater versatility meets electric mobility.", image: 'EQB Family Electric SUV.jpeg' },
    { id: 'eqg_suv', name: "EQG Electric G-Wagon", price: 30000000, category: "Electric", detail: "The legendary G-Class, fully electric and supremely capable.", image: 'EQG Electric G-Wagon.webp' },
];

// Initialize/Update products in localStorage
localStorage.setItem('products_catalog', JSON.stringify(PRODUCTS_DATA));

// --- Rest of your script.js file continues below ---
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
