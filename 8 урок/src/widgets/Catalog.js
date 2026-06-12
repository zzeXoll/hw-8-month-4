import { fetchProducts } from "../entities/productApi.js";
import { ProductCard } from "../entities/ProductCard.js";

export const Catalog = {
    async render(containerId) {
        const container = document.getElementById(containerId);

        try{
            const products = await fetchProducts();
            const productsList = products.map(item => ProductCard(item));
            console.log(productsList)
            container.innerHTML = `
    <div class="products-grid">
        ${productsList.join('')}
    </div>
`;
        }catch(err){
            console.log(err);
            throw err;
        };
    }
};