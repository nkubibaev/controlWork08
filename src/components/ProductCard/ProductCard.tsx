import { Box, Card, CardContent, CardMedia, IconButton, Typography } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import CloseIcon from "@mui/icons-material/Close";
import { NavLink } from "react-router-dom";
import type { ProductWithId } from "../../types";
import { blankImg } from "../../constants";

interface ProductCardProps {
    product: ProductWithId;
}

const ProductCard = ({ product }: ProductCardProps) => {
    return (
        <Card
            sx={{
                width: 190,
                minHeight: 250,
                border: "2px solid #222",
                borderRadius: 0,
                boxShadow: "none",
                position: "relative",
                p: 2,
            }}
        >
            <Box
                sx={{
                    position: "absolute",
                    top: 4,
                    right: 4,
                    display: "flex",
                    gap: 0.5,
                }}
            >
                <IconButton
                    size="small"
                    component={NavLink}
                    to={`/products/${product.id}/edit`}
                >
                    <EditIcon fontSize="small" />
                </IconButton>
                <IconButton
                    size="small"
                    color="error"
                >
                    <CloseIcon fontSize="small" />
                </IconButton>
            </Box>
            <CardMedia
                component="img"
                height="120"
                image={product.picture.trim() || blankImg}
                alt={product.title}
                sx={{
                    objectFit: "cover",
                    border: "2px solid #222",
                    mt: 2,
                    mb: 1.5,
                }}
            />
            <CardContent sx={{ p: 0 }}>
                <Typography>{product.title}</Typography>
                <Typography sx={{ fontWeight: 700 }}>
                    {product.description || "No description"}
                </Typography>
                <Typography color="text.secondary">
                    {product.price} сом
                </Typography>
            </CardContent>
        </Card>
    );
};

export default ProductCard;