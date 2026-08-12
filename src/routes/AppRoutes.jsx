import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home/Home';
import About from '../pages/About/About';
import ITServices from '../pages/ITServices/ITServices';
import AIProducts from '../pages/AIProducts/AIProducts';
import RetailAI from '../pages/RetailAI/RetailAI';
import Industries from '../pages/Industries/Industries';
import Careers from '../pages/Careers/Careers';
import Contact from '../pages/Contact/Contact';
import EmployeeLogin from '../pages/EmployeeLogin/EmployeeLogin';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="it-services" element={<ITServices />} />
        <Route path="ai-products" element={<AIProducts />} />
        <Route path="retail-ai" element={<RetailAI />} />
        <Route path="industries" element={<Industries />} />
        <Route path="careers" element={<Careers />} />
        <Route path="contact" element={<Contact />} />
        <Route path="employee-login" element={<EmployeeLogin />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  );
}
