import { sampleProducts } from "../data/SampleProduct";

export const getProduct = async () => {
  try {
    const respuesta = await fetch("http://localhost:8080/api/producto");
    if(!respuesta.ok){
      throw new Error('Network response was not ok');
    }
    const data = await respuesta.json();
    return data;
  } catch (error) {
    console.error("Error al recuperar los productos:", error);
    return sampleProducts;
  }
};
