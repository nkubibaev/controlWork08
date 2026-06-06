import { AppBar, Box, Button, List, ListItem, Toolbar, Typography } from "@mui/material";
import { NavLink, Outlet } from "react-router-dom";
import { productTypes } from "../../constants";

const Layout = () => {
    return (
        <Box sx={{ minHeight: "100%", backgroundColor: "#f3f6f9" }}>
            <AppBar
                position="static"
                elevation={0}
                sx={{
                    backgroundColor: "#fff",
                    color: "#1f2937",
                    borderBottom: "1px solid #e5e7eb",
                }}
            >
                <Toolbar sx={{ minHeight: "72px", px: 4 }}>
                    <Typography
                        variant="h5"
                        sx={{
                            flexGrow: 1,
                            fontWeight: 800,
                            color: "#16a34a",
                        }}
                    >
                        Mini Market
                    </Typography>
                    <Button
                        component={NavLink}
                        to="/"
                        sx={{
                            color: "#374151",
                            fontWeight: 700,
                            textTransform: "none",
                            fontSize: 17,
                            mr: 1,
                            "&.active": {
                                color: "#16a34a",
                            },
                        }}
                    >
                        Products
                    </Button>
                    <Button
                        component={NavLink}
                        to="/products/new"
                        variant="contained"
                        sx={{
                            backgroundColor: "#16a34a",
                            borderRadius: "12px",
                            px: 3,
                            py: 1,
                            fontWeight: 700,
                            textTransform: "none",
                            boxShadow: "none",
                            "&:hover": {
                                backgroundColor: "#15803d",
                                boxShadow: "none",
                            },
                        }}
                    >
                        Add product
                    </Button>
                </Toolbar>
            </AppBar>

            <Box sx={{ display: "flex" }}>
                <Box
                    component="aside"
                    sx={{
                        width: 290,
                        minHeight: "calc(100vh - 72px)",
                        backgroundColor: "#fff",
                        borderRight: "1px solid #e5e7eb",
                        p: 3,
                    }}
                >
                    <Typography
                        sx={{
                            mb: 2,
                            fontSize: 13,
                            fontWeight: 800,
                            color: "#9ca3af",
                            textTransform: "uppercase",
                            letterSpacing: 1,
                        }}
                    >
                        Categories
                    </Typography>

                    <List sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                        <ListItem sx={{ p: 0 }}>
                            <Button
                                fullWidth
                                component={NavLink}
                                to="/"
                                sx={{
                                    justifyContent: "flex-start",
                                    borderRadius: "12px",
                                    px: 2,
                                    py: 1.2,
                                    color: "#374151",
                                    fontWeight: 700,
                                    textTransform: "none",
                                    "&.active": {
                                        backgroundColor: "#dcfce7",
                                        color: "#16a34a",
                                    },
                                }}
                            >
                                All products
                            </Button>
                        </ListItem>

                        {productTypes.map((type) => (
                            <ListItem key={type.id} sx={{ p: 0 }}>
                                <Button
                                    fullWidth
                                    component={NavLink}
                                    to={`/products/type/${type.id}`}
                                    sx={{
                                        justifyContent: "flex-start",
                                        borderRadius: "12px",
                                        px: 2,
                                        py: 1.2,
                                        color: "#374151",
                                        fontWeight: 700,
                                        textTransform: "none",
                                        "&.active": {
                                            backgroundColor: "#dcfce7",
                                            color: "#16a34a",
                                        },
                                    }}
                                >
                                    {type.title}
                                </Button>
                            </ListItem>
                        ))}
                    </List>
                </Box>

                <Box
                    component="main"
                    sx={{
                        flexGrow: 1,
                        p: 4,
                    }}
                >
                    <Outlet />
                </Box>
            </Box>
        </Box>
    );
};

export default Layout;