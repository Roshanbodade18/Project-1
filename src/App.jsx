import React from 'react';
import { BrowserRouter as Router, Routes, Route, ScrollRestoration } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { CompareProvider } from './context/CompareContext';
import './App.css';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import CarListing from './pages/CarListing';
import CarDetail from './pages/CarDetail';
import SellCar from './pages/SellCar';
import CompareCars from './pages/CompareCars';
import About from './pages/About';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import UpcomingCars from './pages/UpcomingCars';

function App() {
    return (
        <Router>
            <ThemeProvider>
                <CompareProvider>
                    <div className="app-container">
                        <Navbar />
                        <main className="content-area">
                            <Routes>
                                <Route path="/" element={<Home />} />
                                <Route path="/cars" element={<CarListing />} />
                                <Route path="/car/:id" element={<CarDetail />} />
                                <Route path="/sell" element={<SellCar />} />
                                <Route path="/compare" element={<CompareCars />} />
                                <Route path="/upcoming" element={<UpcomingCars />} />
                                <Route path="/about" element={<About />} />
                                <Route path="/contact" element={<Contact />} />
                                <Route path="/faq" element={<FAQ />} />
                                <Route path="*" element={<Home />} />
                            </Routes>
                        </main>
                        <Footer />
                    </div>
                </CompareProvider>
            </ThemeProvider>
        </Router>
    );
}

export default App;
