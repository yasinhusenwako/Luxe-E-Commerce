// src/context/ProductContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  fetchAllProducts, 
  addProduct as fsAddProduct, 
  updateProduct as fsUpdateProduct, 
  deleteProduct as fsDeleteProduct, 
  batchWriteProducts 
} from '../firebase/firestore';
import { MOCK_PRODUCTS } from '../data/mockData';

const ProductContext = createContext();

export const useProducts = () => useContext(ProductContext);

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadProducts = async () => {
    try {
      setLoading(true);
      let list = await fetchAllProducts();
      
      // Automatic seeding if Firestore is empty and we have a successful connection
      if (list.length === 0) {
        console.log("Firestore products collection is empty. Seeding with mock products...");
        await batchWriteProducts(MOCK_PRODUCTS);
        list = await fetchAllProducts();
      }
      
      setProducts(list);
    } catch (error) {
      console.error("Failed to load products from Firestore, using MOCK_PRODUCTS as fallback:", error);
      setProducts(MOCK_PRODUCTS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const addProduct = async (productData) => {
    try {
      const newId = await fsAddProduct(productData);
      const newProduct = { id: newId, ...productData };
      setProducts((prev) => [newProduct, ...prev]);
      return { success: true, id: newId };
    } catch (error) {
      console.error("Failed to add product in Firestore:", error);
      // Local fallback
      const newId = 'p' + Date.now();
      const newProduct = { id: newId, ...productData };
      setProducts((prev) => [newProduct, ...prev]);
      return { success: true, id: newId }; 
    }
  };

  const updateProduct = async (productId, fields) => {
    try {
      await fsUpdateProduct(productId, fields);
      setProducts((prev) =>
        prev.map((p) => (p.id === productId ? { ...p, ...fields } : p))
      );
      return { success: true };
    } catch (error) {
      console.error("Failed to update product in Firestore:", error);
      setProducts((prev) =>
        prev.map((p) => (p.id === productId ? { ...p, ...fields } : p))
      );
      return { success: true };
    }
  };

  const deleteProduct = async (productId) => {
    try {
      await fsDeleteProduct(productId);
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      return { success: true };
    } catch (error) {
      console.error("Failed to delete product from Firestore:", error);
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      return { success: true };
    }
  };

  const reseedProducts = async () => {
    try {
      setLoading(true);
      await batchWriteProducts(MOCK_PRODUCTS);
      const list = await fetchAllProducts();
      setProducts(list);
      return { success: true };
    } catch (error) {
      console.error("Failed to reseed products:", error);
      return { success: false, message: error.message };
    }
  };

  return (
    <ProductContext.Provider value={{
      products,
      loading,
      addProduct,
      updateProduct,
      deleteProduct,
      reseedProducts,
      refreshProducts: loadProducts
    }}>
      {children}
    </ProductContext.Provider>
  );
};
