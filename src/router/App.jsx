import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Home } from "../views/Home.jsx";
import { Layout } from "../components/Layout.jsx"
import { Places } from "../views/Places.jsx";
import { AboutUs } from "../views/AboutUs.jsx";
import { Advisors } from "../views/Advisors.jsx";
import { Contact } from "../views/Contact.jsx";
import { Experience } from "../views/Experience.jsx";

const App = () => {

    return (
        <BrowserRouter >
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="destinos" element= {<Places />} />
                    <Route path="/nosotros" element= {<AboutUs />} />
                    <Route path="/asesores" element= {<Advisors />} />
                    <Route path="/contacto" element= {<Contact />} />
                    <Route path="/experiencias" element= {<Experience />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Route>              
            </Routes>
        </BrowserRouter>
    );
}

export { App }