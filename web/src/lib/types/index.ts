export type Category = {
  id: number
  name: string
}
export type Brand = {
  id: number
  name: string
}

export type Product = {
    id: number;
    name: string;
    description: string;
    price: number;
    image: string;
    brand: { id: number; name: string };
    category: { id: number; name: string };
};