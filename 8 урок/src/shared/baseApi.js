export const BASE_API = 'https://fakestoreapi.com'; 

export const baseApi = async (endpoint) => {
    try{
        const response = await fetch(`${BASE_API}/${endpoint}`);
        return response.json();
    }
    catch(err){
        console.log('Ошибка сервера: ', err);
        throw err;
    }
};