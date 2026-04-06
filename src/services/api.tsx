import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

export const productAPI = {
  // Fetch products by category ID
  getProductsByCategory: (categoryId: number) =>
    axios.get(`${API_BASE_URL}/products/category/${categoryId}`)
      .then(response => response.data) // important: return only the data
};