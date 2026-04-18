import CartItems from "./CartItems";

function Cart({ cart, onUpdate, onRemove, total}) {
return (
    <div className="bg-zinc-800 p-6 rounded-lg w-full max-w-3xl mx-auto">
    <h2 className="text-2xl font-bold mb-5">🛒 Cart</h2>

    {cart.map((item) => (
        <CartItems
            key={item.id}
            item={item}
            onUpdate={onUpdate}
            onRemove={onRemove}
        />
    ))}

    {/* Total */}
    <div className="text-right mt-5 text-xl font-bold">Total: ₹{total}</div>
    </div>
);
}
export default Cart;
