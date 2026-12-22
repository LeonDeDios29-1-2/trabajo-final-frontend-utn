import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import React from "react";
import { Home } from "../views/Home";

const App = () => {

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export { App }