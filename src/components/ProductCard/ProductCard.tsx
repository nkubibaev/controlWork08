import {
    Box,
    Card,
    CardContent,
    CardMedia,
    IconButton,
    Typography,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import CloseIcon from "@mui/icons-material/Close";
import { NavLink } from "react-router-dom";
import type { ProductWithId } from "../../types";
import { blankImg } from "../../constants";

interface ProductCardProps {
    product: ProductWithId;
    onDelete: (id: string) => void;
}

const ProductCard = ({ product, onDelete }: ProductCardProps) => {
    return (
        <Card
            sx={{
                width: 240,
                minHeight: 330,
                borderRadius: "20px",
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.08)",
                overflow: "hidden",
                position: "relative",
                backgroundColor: "#fff",
                transition: "0.25s",
                "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0 16px 40px rgba(0, 0, 0, 0.14)",
                },
            }}
        >
            <Box
                sx={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    zIndex: 2,
                    display: "flex",
                    gap: 1,
                }}
            >
                <IconButton
                    size="small"
                    component={NavLink}
                    to={`/products/${product.id}/edit`}
                    sx={{
                        backgroundColor: "#fff",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                        "&:hover": {
                            backgroundColor: "#e0f2fe",
                            color: "#0284c7",
                        },
                    }}
                >
                    <EditIcon fontSize="small" />
                </IconButton>

                <IconButton
                    size="small"
                    onClick={() => onDelete(product.id)}
                    sx={{
                        backgroundColor: "#fff",
                        color: "#dc2626",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                        "&:hover": {
                            backgroundColor: "#fee2e2",
                            color: "#b91c1c",
                        },
                    }}
                >
                    <CloseIcon fontSize="small" />
                </IconButton>
            </Box>

            <CardMedia
                component="img"
                height="170"
                image={product.picture.trim() || blankImg}
                alt={product.title}
                sx={{
                    objectFit: "cover",
                    backgroundColor: "#f3f4f6",
                }}
            />

            <CardContent sx={{ p: 2.5 }}>
                <Typography
                    variant="h6"
                    sx={{
                        fontWeight: 800,
                        mb: 1,
                        color: "#111827",
                    }}
                >
                    {product.title}
                </Typography>

                <Typography
                    sx={{
                        color: "#6b7280",
                        fontSize: 14,
                        minHeight: 42,
                        mb: 2,
                    }}
                >
                    {product.description || "No description"}
                </Typography>

                <Box
                    sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        px: 1.5,
                        py: 0.7,
                        borderRadius: "999px",
                        backgroundColor: "#dcfce7",
                        color: "#15803d",
                        fontWeight: 800,
                    }}
                >
                    {product.price} KGS
                </Box>
            </CardContent>
        </Card>
    );
};

export default ProductCard;