// جلب المنتجات من الخادم
async function fetchProducts() {
    try {
        const response = await fetch('http://localhost:5000/api/products');
        const products = await response.json();
        
        const productList = document.getElementById('productList');
        productList.innerHTML = products.map(product => `
            <div class="product-card">
                <h3>${product.name}</h3>
                <p>السعر: ${product.price} ريال</p>
                <button onclick="addToCart(${product.id})">أضف إلى السلة</button>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error fetching products:', error);
    }
}

function addToCart(productId) {
    // إضافة المنتج إلى عربة التسوق
    console.log(`تمت إضافة المنتج ${productId} إلى السلة`);
}

// جلب المنتجات عند تحميل الصفحة
window.onload = fetchProducts;