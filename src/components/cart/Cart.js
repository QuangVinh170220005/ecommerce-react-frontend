import axios from "axios"
import API_URL from "../../config"
import { useContext, useEffect, useState } from "react"
import { CartContext } from "../Context"
import { useDispatch } from "react-redux"
import { setCartQty } from "../../redux/CounterSlice"

function Cart(props){
    const [products, setProduct] = useState([])
    const token =  localStorage.getItem('token')
    const {setQty} = useContext(CartContext)
    const dispatch = useDispatch()
    
    useEffect(() =>{
        const cart = JSON.parse(localStorage.getItem('cart')||"{}")
        axios.post(`${API_URL}/api/product/cart`, {
            cart: cart
        }, {
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/json"
            }
        })
        .then((res) =>{
            console.log(res.data)
            setProduct(res.data.products)
        })
        .catch(err => console.log(err))
    }, [token])

    function updateQty(id, check){
        const cart = JSON.parse(localStorage.getItem('cart'))
        
        if(check === true){
            cart[id] = cart[id] + 1
        }else{
            cart[id] = cart[id] - 1
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        setProduct(state =>{
            return state.map(function(product){
                if(product.id === id){
                    return {...product, qty:cart[id]}
                }else{
                    return product
                }
            })
        })

        let total = 0
        Object.values(cart).map(qty => {
            total += qty;
        });
        setQty(total);
        dispatch(setCartQty(total));
    }

    const cartTotal = () =>{
        let total = 0;
        products.forEach(function(product){
            total += product.price * product.qty
        })
        return total
    }

    function handleDelete(id){
        const cart = JSON.parse(localStorage.getItem('cart'))
        delete cart[id]
        localStorage.setItem('cart', JSON.stringify(cart))
        setProduct(products.filter(product => product.id !== id))
        let total = 0;
        Object.values(cart).map(qty => {
            total += qty;
        });
        setQty(total);
        dispatch(setCartQty(total));
    }

    return (
        <>
            <div className="col-sm-9">
                <section id="cart_items">
                <div className="breadcrumbs">
                    <ol className="breadcrumb">
                    <li><a href="/">Home</a></li>
                    <li className="active">Shopping Cart</li>
                    </ol>
                </div>
                <div className="table-responsive cart_info">
                    <table className="table table-condensed">
                        <thead>
                            <tr className="cart_menu">
                                <td className="image">Item</td>
                                <td className="description"></td>
                                <td className="price">Price</td>
                                <td className="quantity">Quantity</td>
                                <td className="total">Total</td>
                                <td></td>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                products.map((product) =>{
                                    const image = JSON.parse(product.image)
                                    
                                    return(
                                        <tr key={product.id}>
                                            <td className="cart_product">
                                                <a href="/product-detail/1"><img width="100px" height="100px" src={`${API_URL}/user/images/product-details/${image[0]}`} alt=""/></a>
                                            </td>
                                            <td className="cart_description">
                                                <h4><a href="/product-detail/1">{product.name}</a></h4>
                                                <p>Web ID: {product.id}</p>
                                            </td>
                                            <td className="cart_price">
                                                <p>${product.price}</p>
                                            </td>
                                            <td className="cart_quantity">
                                                <div className="cart_quantity_button">
                                                    <button className="cart_quantity_up" type="button" onClick={() => updateQty(product.id, true)}> + </button>
                                                    <input className="cart_quantity_input" type="text" name="quantity" value={product.qty} autoComplete="off" size="2"/>
                                                    <button className="cart_quantity_down" type="button" onClick={() => updateQty(product.id, false)}> - </button>
                                                </div>
                                            </td>
                                            <td className="cart_total">
                                                <p className="cart_total_price">${(product.qty) * (product.price)}</p>
                                            </td>
                                            <td className="cart_delete">
                                                <button className="cart_quantity_delete" onClick={() => {handleDelete(product.id)}} type="button" aria-label="Remove item"><i className="fa fa-times"></i></button>
                                            </td>
                                        </tr>
                                    )
                                })
                            }
                        </tbody>
                    </table>
                </div>
                </section>
            <section id="do_action">
			<div className="heading">
				<h3>What would you like to do next?</h3>
				<p>Choose if you have a discount code or reward points you want to use or would like to estimate your delivery cost.</p>
			</div>
			<div className="row">
				<div className="col-sm-6">
					<div className="chose_area">
						<ul className="user_option">
							<li>
								<input type="checkbox"/>
								<label>Use Coupon Code</label>
							</li>
							<li>
								<input type="checkbox"/>
								<label>Use Gift Voucher</label>
							</li>
							<li>
								<input type="checkbox"/>
								<label>Estimate Shipping & Taxes</label>
							</li>
						</ul>
						<ul className="user_info">
							<li className="single_field">
								<label>Country:</label>
								<select>
									<option>United States</option>
									<option>Bangladesh</option>
									<option>UK</option>
									<option>India</option>
									<option>Pakistan</option>
									<option>Ucrane</option>
									<option>Canada</option>
									<option>Dubai</option>
								</select>
								
							</li>
							<li className="single_field">
								<label>Region / State:</label>
								<select>
									<option>Select</option>
									<option>Dhaka</option>
									<option>London</option>
									<option>Dillih</option>
									<option>Lahore</option>
									<option>Alaska</option>
									<option>Canada</option>
									<option>Dubai</option>
								</select>
							
							</li>
							<li className="single_field zip-field">
								<label>Zip Code:</label>
								<input type="text"/>
							</li>
						</ul>
						<a className="btn btn-default update" href="đ">Get Quotes</a>
						<a className="btn btn-default check_out" href="đ">Continue</a>
					</div>
				</div>
				<div className="col-sm-6">
					<div className="total_area">
						<ul>
							<li>Cart Sub Total <span>${cartTotal()}</span></li>
							<li>Eco Tax <span>$2</span></li>
							<li>Shipping Cost <span>Free</span></li>
							<li>Total <span>$61</span></li>
						</ul>
							<a className="btn btn-default update" href="đ">Update</a>
							<a className="btn btn-default check_out" href="đ">Check Out</a>
					</div>
				</div>
			</div>
		    </section>
            </div>
        </>
    )
}
export default Cart