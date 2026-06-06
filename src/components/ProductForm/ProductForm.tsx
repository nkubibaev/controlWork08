import { Box, Button, MenuItem, Paper, TextField, Typography } from "@mui/material";
import { type ChangeEvent, type SubmitEvent, useState } from "react";
import { toast } from "react-toastify";
import type { Product } from "../../types";
import {productTypes} from "../../constants.ts";

interface Props {
    initialProduct?: Product;
    onSubmit: (product: Product) => Promise<void>;
    isEdit?: boolean;
}

const emptyProduct: Product = {
    type: "fruits-veg",
    title: "",
    description: "",
    price: 0,
    picture: "",
};

const ProductForm = ({initialProduct = emptyProduct,onSubmit,isEdit = false}: Props) => {
    const [product, setProduct] = useState<Product>(initialProduct);
    const [saving, setSaving] = useState(false);

    const changeProduct = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setProduct((prevState) => ({
            ...prevState,
            [name]: name === "price" ? Number(value) : value,
        }));
    };

    const submitForm = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!product.title.trim()) {
            toast.error("Enter product title");
            return;
        }

        if (!product.type.trim()) {
            toast.error("Choose product type");
            return;
        }

        if (product.price <= 0) {
            toast.error("Price must be greater than 0");
            return;
        }

        setSaving(true);

        try {
            await onSubmit({
                ...product,
                title: product.title.trim(),
                description: product.description.trim(),
                picture: product.picture.trim(),
            });
        } finally {
            setSaving(false);
        }
    };

    return (
        <Paper
            elevation={0}
            sx={{
                maxWidth: 700,
                mx: "auto",
                p: 4,
                borderRadius: "24px",
                backgroundColor: "#fff",
                boxShadow: "0 10px 35px rgba(0,0,0,0.08)",
            }}
        >
            <Typography variant="h4" sx={{ mb: 3, fontWeight: 800, color: "#111827"}}>
                {isEdit ? "Edit product" : "Add new product"}
            </Typography>
            <Box
                component="form"
                onSubmit={submitForm}
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2.5,
                }}
            >
                <TextField
                    select
                    label="Type"
                    name="type"
                    value={product.type}
                    onChange={changeProduct}
                    required
                >
                    {productTypes.map((type) => (
                        <MenuItem key={type.id} value={type.id}>
                            {type.title}
                        </MenuItem>
                    ))}
                </TextField>
                <TextField
                    label="Title"
                    name="title"
                    value={product.title}
                    onChange={changeProduct}
                    required
                />
                <TextField
                    multiline
                    minRows={3}
                    label="Description"
                    name="description"
                    value={product.description}
                    onChange={changeProduct}
                />
                <TextField
                    type="number"
                    label="Price"
                    name="price"
                    value={product.price}
                    onChange={changeProduct}
                    required
                />
                <TextField
                    label="Picture URL"
                    name="picture"
                    value={product.picture}
                    onChange={changeProduct}
                    sx={{ mb: 3 }}
                />
                <Button type="submit" variant="contained" disabled={saving}>
                    {saving ? "Saving..." : "Save"}
                </Button>
            </Box>
        </Paper>
    );
};

export default ProductForm;