import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Course {
    dept: string;
    number: number;
    title: string;
    description: string;
    prereqs?: string | string[];
    'cross-listed'?: string[];
}

interface CartContextType {
    cartItems: Course[];
    addToCart: (course: Course) => void;
    removeFromCart: (courseId: number) => void;
    clearCart: () => void;
    isInCart: (courseId: number) => boolean;
    totalCredits: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const MAX_COURSES = 7;

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [cartItems, setCartItems] = useState<Course[]>([]);

    const addToCart = (course: Course) => {
        if (cartItems.length >= MAX_COURSES) {
          return;
        }

        if (!cartItems.find(item => item.number === course.number)) {
            setCartItems(prev => [...prev, course]);
        }
    };

    const removeFromCart = (courseNum: number) => {
        setCartItems(prev => prev.filter(item => item.number !== courseNum));
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const isInCart = (courseId: number) => {
        return cartItems.some(item => item.number === courseId);
    };

    const totalCredits = cartItems.reduce((sum, item) => sum + 1, 0);

    return (
        <CartContext.Provider value={{
          cartItems,
          addToCart,
          removeFromCart,
          clearCart,
          isInCart,
          totalCredits
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};