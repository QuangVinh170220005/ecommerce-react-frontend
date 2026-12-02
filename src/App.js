import './App.css';
import Head from './components/layouts/Head';
import Footer from './components/layouts/Footer';
import MenuLeft from './components/layouts/MenuLeft'; 
import { useLocation } from 'react-router-dom';
import MenuAccount from './components/layouts/MenuAccount';
import { useState } from 'react';
import { CartContext } from './components/Context';

function App(props) {
  const params = useLocation()

  const totalQty = () =>{
    const cart = JSON.parse(localStorage.getItem('cart') || "{}")
    let total = 0

    Object.values(cart).map(qty => {
      total += qty;
    })
    return total
  }
  const [qty, setQty] = useState(totalQty);

  const totalWishlist = () =>{
    const wishlist = JSON.parse(localStorage.getItem('wishlist')||"[]")
    return wishlist.length
  }
  const [wish, setWish] = useState(totalWishlist)

  return (
   <>
      <CartContext.Provider value={{qty, setQty, wish, setWish}}>
        <Head/>
          <section>
          <div className="container">
            <div className="row">
              {params.pathname.includes("account") ? <MenuAccount /> : <MenuLeft />}
              {props.children}
            </div>
          </div>
        </section>
        <Footer/>
      </CartContext.Provider>
   </>
  );
}

export default App;
