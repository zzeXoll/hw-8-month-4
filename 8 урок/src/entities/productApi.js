import { baseApi } from "../shared/baseApi.js";

export const fetchProducts = () => {
    return baseApi('products');
};