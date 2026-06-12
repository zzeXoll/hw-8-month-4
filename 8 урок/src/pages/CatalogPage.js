import { Catalog } from "../widgets/Catalog.js";

export const CatalogPage = {
    async render(rootId) {
        const root = document.getElementById(rootId);

        root.innerHTML = `
            <h2>Каталог товаров из FakeStoreApi</h2>
            <main id="products-slot"></main>
        `;

        Catalog.render('products-slot');
    }
};