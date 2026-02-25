export async function fetchProducts() {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    if (!res.ok) throw new Error("API Error");
    return await res.json();
  } catch (err) {
    console.error(err);
    return [];
  }
}