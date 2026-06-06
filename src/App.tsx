import {Route, Routes} from "react-router-dom";
import Layout from "./components/Layout/Layout.tsx";
import Products from "./pages/Products/Products.tsx";
import ProductFormPage from "./pages/ProductFormPage/ProductFormPage.tsx";
import './App.css'

const App = () => {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<Products />} />
                <Route path="products/type/:typeId" element={<Products />} />
                <Route path="products/new" element={<ProductFormPage />} />
                <Route path="products/:id/edit" element={<ProductFormPage />} />
            </Route>
        </Routes>
    )
};

export default App
