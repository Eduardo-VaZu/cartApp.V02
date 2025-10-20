const PRODUCT_CART_KEY = "product_data";

export const getStorageProduct = () => {
  try {
    const storeData = localStorage.getItem(PRODUCT_CART_KEY);
    return storeData ? JSON.parse(storeData) : null;
  } catch (error) {
    console.error("Error al recuperar datos del localStorage", error);
    return null;
  }
};

export const saveStorageProduct = (setProduct) => {
  try {
    localStorage.setItem(PRODUCT_CART_KEY, JSON.stringify(setProduct));
    return true;
  } catch (error) {
    console.error("Error al guardar datos en localStorage:", error);
    return false;
  }
};

export const updateStorageProduct = (setProduct) => {
  saveStorageProduct(setProduct);
};

export const deleteStorageProduct = () => {
  try {
    localStorage.removeItem(PRODUCT_CART_KEY);
    return true;
  } catch (error) {
    console.error("Error al resetear datos del localStorage:", error);
    return false;
  }
};
