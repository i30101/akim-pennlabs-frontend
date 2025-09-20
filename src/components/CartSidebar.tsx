import React from 'react';
import { Trash2, CreditCard, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useCart } from '@/contexts/CartContext';
import { useNavigate } from 'react-router-dom';

interface CartSidebarProps {
  onClose: () => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ onClose }) => {
  const { cartItems, removeFromCart, totalCredits, clearCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    
    const courseIds = cartItems.map(course => course.number).join(',');
    navigate(`/checkout?courses=${courseIds}`);
    onClose();
  };

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center py-12">
        <ShoppingBag className="h-16 w-16 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">Your cart is empty</h3>
        <p className="text-muted-foreground mb-6">
          Start browsing courses to add them to your cart

        </p>
        <Button onClick={onClose} variant="outline">
          Continue Shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-auto space-y-4 py-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">
            {cartItems.length}/7 courses selected
          </span>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={clearCart}
            className="text-destructive hover:text-destructive"
          >
            Clear All
          </Button>
        </div>

          {cartItems.map((course) => (
              <Card key={course.number} className="p-0">
                  <CardContent className="p-4">
                      <div className="flex justify-between items-center gap-3">
                          <div className="flex-1">
                              <h3 className="font-semibold text-sm leading-tight mb-1">
                                  {"CIS"} {course.number}
                              </h3>
                          </div>
                          <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeFromCart(course.number)}
                              className="text-destructive hover:text-destructive p-1 h-auto"
                          >
                              <Trash2 className="h-4 w-4" />
                          </Button>
                      </div>
                  </CardContent>
              </Card>
          ))}
      </div>

      <div className="border-t pt-4 space-y-4 mb-6">
          <Button
              onClick={handleCheckout}
              className="bg-purple-700 w-full text-white hover:bg-purple-700"
              size="lg"
          >
              <CreditCard className="mr-2 h-3 w-4" />
              Checkout
          </Button>
      </div>
    </div>
  );
};

export default CartSidebar;