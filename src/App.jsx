import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";
import products from "./data/product";
import { useCart } from "./hooks/useCart";
function App() {
    const { cart, updateQuantity, removeFromCart, addToCart, total } =
        useCart();
    return (
        <div className="main flex  bg-zinc-900 min-h-screen text-white p-10">
            <div className="cartitems flex gap-10 flex-wrap w-[60%]">
                {products.map((data, idx) => {
                    return (
                        <ProductCard
                            key={idx}
                            data={data}
                            onAddtoCart={addToCart}
                        />
                    );
                })}
            </div>
            <div className="cart h-auto w-[40%]">
                <Cart
                    cart={cart}
                    onRemove={removeFromCart}
                    total={total}
                    onUpdate={updateQuantity}
                />
            </div>
        </div>
    );
}

export default App;
