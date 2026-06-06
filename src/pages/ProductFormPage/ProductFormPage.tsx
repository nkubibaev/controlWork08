import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import axiosApi from "../../axiosApi.ts";
import ProductForm from "../../components/ProductForm/ProductForm.tsx";
import Spinner from "../../components/Spinner/Spinner.tsx";
import type { Product } from "../../types";

const ProductFormPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(false);

    const isEdit = Boolean(id);

    useEffect(() => {
        if (!id) return;

        const fetchProduct = async () => {
            setLoading(true);

            try {
                const { data } = await axiosApi<Product | null>(
                    `/products/${id}.json`
                );

                if (!data) {
                    toast.error("Product not found");
                    navigate("/");
                    return;
                }

                setProduct(data);
            } catch {
                toast.error("Product loading error");
            } finally {
                setLoading(false);
            }
        };

        void fetchProduct();
    }, [id, navigate]);

    const saveProduct = async (productData: Product) => {
        try {
            if (id) {
                await axiosApi.put(`/products/${id}.json`, productData);
                toast.success("Product updated");

                navigate(`/products/type/${productData.type}`);
                return;
            }

            await axiosApi.post("/products.json", productData);
            toast.success("Product created");

            navigate("/");
        } catch {
            toast.error("Product saving error");
        }
    };

    if (loading) return <Spinner />;

    if (isEdit && !product) return null;

    return (
        <ProductForm
            initialProduct={product || undefined}
            onSubmit={saveProduct}
            isEdit={isEdit}
        />
    );
};

export default ProductFormPage;