import API from '../api';
import { fetchProductsStart, 
  fetchProductsSuccess, 
  fetchProductsFailure,
  addProductStart,
  addProductSuccess,
  addProductFailure
 } from '../features/products/productSlice';

export const fetchProducts = () => async (dispatch) => {
    dispatch(fetchProductsStart());
    try {
        //await API.put('/products/${updatedProduct.id}', updatedProduct);
        const response = await API.get('http://localhost:8000/product');
        console.log('Products data:', response.data);
        dispatch(fetchProductsSuccess(response.data));
    } catch (error) {
        console.error("Error fetching products:", error);
        dispatch(fetchProductsFailure(error.message));
    }
};

export const addProduct = (productData) => async (dispatch) => {
  
  try {
    dispatch(addProductStart());

    if (!productData.title || !productData.price) {
      throw new Error('Product title and price are required');
    }

    // Format the price as a number
    const formattedProduct = {
      ...productData,
      price: Number(productData.price)
    };

    const response = await API.post('/product', productData);
    dispatch(addProductSuccess(response.data));
    return response.data;
    // Fetch all products again to ensure synchronization
    dispatch(fetchProducts());
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.message || 'Failed to add product';
    dispatch(addProductFailure(errorMessage));
    throw error;
  }
};