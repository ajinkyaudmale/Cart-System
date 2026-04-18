import { useEffect, useMemo, useState } from "react";

export function useCart() {
    const [cart, setCart] = useState(() => {
        try {
            const saveCart = localStorage.getItem("cart");
            return saveCart ? JSON.parse(saveCart) : [];
        } catch (error) {
            console.error("local storage has no data", error);
            return [];
        }
    });

    //add
    useEffect(() => {
        try {
            localStorage.setItem("cart", JSON.stringify(cart));
        } catch (error) {
            console.error("something went wrong", error);
        }
    }, [cart]);

    //sync
    useEffect(() => {
        const handleStorage = (e) => {
            if (e.key === "cart") {
                try {
                    const newCartData = JSON.parse(e.newValue || "[]");
                    setCart(newCartData);
                } catch (error) {
                    console.error("Failed to display ", error);
                }
            }
        };
        window.addEventListener("storage", handleStorage);

        return () => {
            window.removeEventListener("storage", handleStorage);
        };
    }, []);

    const addToCart = (product) => {
        setCart((currentCart) => {
            const existingItems = currentCart.find(
                (item) => item.id === product.id,
            );
            if (existingItems) {
                return currentCart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item,
                );
            }
            return [...currentCart, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (productID) => {
        setCart((currentCart) =>
            currentCart.filter((item) => item.id !== productID),
        );
    };

    const updateQuantity = (productID, noOfItems) => {
        setCart((currentCart) => {
            const updated = currentCart.map((item) =>
                item.id === productID
                    ? {
                          ...item,
                          quantity: Math.max(0, item.quantity + noOfItems),
                      }
                    : item,
            );
            return updated.filter((item) => item.quantity > 0);
        });
    };

    const total = useMemo(() => {
        return Number(
            cart.reduce((sum, item) => {
                const itemTotal = item.price * (item.quantity || 0);
                return sum + itemTotal;
            }, 0),
        );
    }, [cart]);

    return {
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        total,
    };
}
