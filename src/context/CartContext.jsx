import { createContext, useContext, useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { useAuth } from './AuthContext';
import { userService } from '../services/userService';

const CartContext = createContext();

export const useCart = () => {
    return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
    const { user, isAuthenticated } = useAuth();
    const [cart, setCart] = useState(() => {
        try {
            const localCart = localStorage.getItem('plant-nursery-cart');
            return localCart ? JSON.parse(localCart) : [];
        } catch (error) {
            console.error('Error parsing cart data:', error);
            return [];
        }
    });

    // Use a ref to track if the initial load from server has happened
    const isLoadedFromServer = useRef(false);

    // Load cart from server when user logs in
    useEffect(() => {
        if (isAuthenticated && user?.cart) {
            setCart(user.cart);
            isLoadedFromServer.current = true;
        } else if (!isAuthenticated) {
            isLoadedFromServer.current = false;
        }
    }, [isAuthenticated, user]);

    // Save cart to local storage (always) and server (if logged in)
    useEffect(() => {
        // Save to local storage
        try {
            localStorage.setItem('plant-nursery-cart', JSON.stringify(cart));
        } catch (error) {
            console.error('Error saving cart data:', error);
        }

        // Sync to server if logged in
        const syncToServer = async () => {
            if (isAuthenticated && user?.id) {
                try {
                    await userService.updateUser(user.id, { cart });
                } catch (error) {
                    console.error('Failed to sync cart to server:', error);
                }
            }
        };

        if (isAuthenticated) {
            syncToServer();
        }

    }, [cart, isAuthenticated, user]);

    const addToCart = (plant) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item.id === plant.id);
            if (existingItem) {
                return prevCart.map((item) =>
                    item.id === plant.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevCart, { ...plant, quantity: 1 }];
        });
    };

    const removeFromCart = (id) => {
        setCart((prevCart) => prevCart.filter((item) => item.id !== id));
    };

    const updateQuantity = (id, quantity) => {
        if (quantity < 1) return;
        setCart((prevCart) =>
            prevCart.map((item) => (item.id === id ? { ...item, quantity } : item))
        );
    };

    const clearCart = () => {
        setCart([]);
    };

    const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

    const processCheckout = async (shippingDetails) => {
        const orderData = {
            items: cart,
            total: cartTotal,
            shippingDetails
        };

        if (isAuthenticated && user?.id) {
            await userService.addOrderToUser(user.id, orderData);
        }

        // Clear local cart state
        clearCart();
    };

    const value = {
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
        processCheckout
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

CartProvider.propTypes = {
    children: PropTypes.node.isRequired,
};
