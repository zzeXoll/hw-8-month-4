export const ProductCard = (product) => {
    return `
        <div class="product-card">
            <img class="product-image" src="${product.image}" alt="${product.title}">
            <h2 class="product-title">${product.title}</h2>
            <p class="product-description">${product.description}</p>
            <span class="product-price">${product.price}$</span>
        </div>
    `;
};