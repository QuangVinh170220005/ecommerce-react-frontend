import axios from "axios"
import API_URL from "../../config"
import {  useContext, useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { CartContext } from "../Context";

function Wishlist(props){
    const [products, setProducts] = useState([])
    const token = localStorage.getItem('token')
    const {setWish} = useContext(CartContext)

    useEffect(() =>{
        const wishlist = JSON.parse(localStorage.getItem('wishlist') || "[]")
        axios.get(`${API_URL}/api/product/wishlist`, {
            headers:{
                Authorization: `Bearer ${token}`,
                Accept: "application/json"
            }
        })
        .then((res) =>{
            console.log(res.data)
            const productAll = res.data.product
            const wish = productAll.filter(product => wishlist.includes(product.id))
            setProducts(wish)
        }) 
        .catch(err => console.log(err))
    }, [token])

    function handleDelete(id) {
        const wishlist = JSON.parse(localStorage.getItem('wishlist') || "[]")
        const newWishlist = wishlist.filter(item => item !== id)

        localStorage.setItem('wishlist', JSON.stringify(newWishlist))
        setProducts(products.filter(product => product.id !== id))

        setWish(newWishlist.length)
    }

    return (
        <>
            <div className="col-sm-9 padding-right">
                <div className="features_items">
                    <h2 className="title text-center">Wishlist Items</h2>

                    {products.length === 0 ? (
                        <p className="text-center">Chưa có sản phẩm nào trong Wishlist.</p>
                    ) : (
                        products.map((product) => {
                            const image = JSON.parse(product.image);
                            return (
                                <div className="col-sm-4" key={product.id}>
                                    <div className="product-image-wrapper">
                                        <div className="single-products">
                                            <div className="productinfo text-center">
                                                <img src={`${API_URL}/user/images/product-details/${image[0]}`} alt="" />
                                                <h2>${product.price}</h2>
                                                <Link to={`/product-detail/${product.id}`}><p>{product.name}</p></Link>
                                                <button type="button" className="btn btn-default add-to-cart">
                                                    <i className="fa fa-shopping-cart"></i>Add to cart
                                                </button>
                                            </div>
                                            <div className="product-overlay">
                                                <div className="overlay-content">
                                                    <h2>${product.price}</h2>
                                                    <Link to={`/product-detail/${product.id}`}><p>{product.name}</p></Link>
                                                    <button type="button" className="btn btn-default add-to-cart">
                                                        <i className="fa fa-shopping-cart"></i>Add to cart
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="choose">
                                            <ul className="nav nav-pills nav-justified">
                                                <li>
                                                    <button type="button" onClick={() => handleDelete(product.id)} className="btn btn-link">
                                                        <i className="fa fa-trash-o"></i> Delete Wishlist
                                                    </button>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            )
                        })
                    )}
                </div>
            </div>
        </>
    )
}
export default Wishlist