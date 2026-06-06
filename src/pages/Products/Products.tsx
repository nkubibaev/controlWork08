import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import axiosApi from "../../axiosApi";
import ProductCard from "../../components/ProductCard/ProductCard.tsx";
import Spinner from "../../components/Spinner/Spinner.tsx";
import { productTypes } from "../../constants";
import type { ProductsList, ProductWithId } from "../../types";

const Products = () => {
    const { typeId } = useParams();
    const [products, setProducts] = useState<ProductWithId[]>([]);
    const [loading, setLoading] = useState(false);

    const currentCategory = productTypes.find(
        (type) => type.id === typeId
    );

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);

            try {
                const url = typeId
                    ? `/products.json?orderBy="type"&equalTo="${typeId}"`
                    : "/products.json";

                const { data } = await axiosApi<ProductsList | null>(url);

                if (!data) {
                    setProducts([]);
                    return;
                }

                const productsList: ProductWithId[] = Object.keys(data).map((id) => ({
                    id,
                    ...data[id],
                }));

                setProducts(productsList);
            } catch {
                toast.error("Products loading error");
            } finally {
                setLoading(false);
            }
        };

        void fetchProducts();
    }, [typeId]);

    const deleteProduct = async (id: string) => {
        const isConfirmed = confirm("Delete this product?");

        if (!isConfirmed) return;

        try {
            await axiosApi.delete(`/products/${id}.json`);

            setProducts((prevState) =>
                prevState.filter((product) => product.id !== id)
            );

            toast.success("Product deleted");
        } catch {
            toast.error("Product delete error");
        }
    };

    if (loading) return <Spinner />;

    return (
        <>
            <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
                {typeId ? currentCategory?.title || "Category" : "All"}
            </Typography>

            {products.length === 0 ? (
                <Typography variant="h6" color="text.secondary">
                    Products are empty
                </Typography>
            ) : (
                <Box
                    sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 4,
                    }}
                >
                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onDelete={deleteProduct}
                        />
                    ))}
                </Box>
            )}
        </>
    );
};

export default Products;