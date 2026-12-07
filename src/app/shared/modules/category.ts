import { IProduct } from "./products";

export interface ICategory{
    id: number;
    name: string;
    description: string;
    products: IProduct[];
}