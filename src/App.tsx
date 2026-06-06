import {Route, Routes} from "react-router-dom";
import Layout from "./components/Layout/Layout.tsx";
import Products from "./pages/Products/Products.tsx";
import ProductForm from "./pages/ProductForm/ProductForm.tsx";
import './App.css'

const App = () => {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<Products />} />
                <Route path="products/type/:typeId" element={<Products />} />
                <Route path="products/new" element={<ProductForm />} />
                <Route path="products/:id/edit" element={<ProductForm />} />
            </Route>
        </Routes>
    )
};

export default App
