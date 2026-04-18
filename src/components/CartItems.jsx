import React from "react";

function CartItems({ item, onUpdate, onRemove }) {
    return (
        <div className="flex items-center justify-between bg-zinc-700 p-4 rounded-xl mb-3">
            {/* Image */}
            <img
                src={item.img}
                alt={item.name}
                className="w-16 h-16 object-cover rounded"
            />

            {/* Info */}
            <div className="flex-1 ml-4 mr-2">
                <h3 className="text-lg font-semibold">{item.name}</h3>
                <p className="text-sm text-zinc-300">₹{item.price}</p>
            </div>

            {/* Quantity Controls */}
            <div className="flex items-center gap-3">
                <button
                    onClick={() => onUpdate(item.id, -1)}
                    className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
                >
                    Remove
                </button>

                <span className="min-w-5 text-center">{item.quantity}</span>

                <button
                    onClick={() => onUpdate(item.id, 1)}
                    className="bg-green-500 px-3 py-1 rounded hover:bg-green-600"
                >
                    Add
                </button>
            </div>

            {/* Item Total */}
            <div className="ml-5 font-bold w-20 text-right">
                ₹{item.price * item.quantity}
            </div>

            {/* Remove Button */}
            <button
                onClick={() => onRemove(item.id)}
                className="ml-4 text-red-400 hover:text-red-600"
            >
                ✕
            </button>
        </div>
    );
}

export default CartItems;
