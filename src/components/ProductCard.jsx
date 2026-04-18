import React from "react";

function ProductCard({ data, onAddtoCart }) {
    const { id, name, price, img } = data;
    return (
        <div
            className="card p-5 rounded-md bg-cover bg-center"
            style={{ backgroundImage: `url(${img})` }}
        >
            <div className="flex justify-between gap-5 mb-5">
                <h1 className="text-5xl font-semibold text-zinc-900">{name}</h1>
                <div className="inner bg-black rounded-full p-5 flex justify-center">
                    <h1 className="text-2xl font-semibold text-white">{id}</h1>
                </div>
            </div>
            <div className="w-[55%] bg-gray-900/50 rounded-lg p-2">
                <h1 className="text-4xl font-semibold text-white ">
                    Rs: {price}
                </h1>
            </div>
            <button
                className="bg-blue-500 opacity-60 text-3xl mt-2 rounded-lg p-4"
                onClick={() => onAddtoCart(data)}
            >
                Add To Cart
            </button>
        </div>
    );
}

export default ProductCard;
