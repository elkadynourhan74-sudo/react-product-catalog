import React from 'react';
import './App.css';
import Footer from './Components/Footer';
import Header from './Components/Header';
import ProductList from './Components/ProductList';
function App() {
  return (
    <div>
      <Header/>
      <ProductList/>
      <Footer/>
    </div>
  );
}

export default App;
