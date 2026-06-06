export interface Product {
    type: string;
    title: string;
    description: string;
    price: number;
    picture: string;
}

export interface ProductWithId extends Product {
    id: string;
}

export interface ProductsList {
    [id: string]: Product;
}