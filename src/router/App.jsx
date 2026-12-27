import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "../views/Home.jsx";
import { Layout } from "../components/Layout.jsx"
import { Places } from "../views/Places.jsx";
const App = () => {

    return (
        <BrowserRouter >
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="destinos" element= {<Places />} />
                </Route>              
            </Routes>
        </BrowserRouter>
    );
}

export { App }