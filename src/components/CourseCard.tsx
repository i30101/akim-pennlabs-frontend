import React, { useState } from 'react';
import { Plus, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useCart, Course } from '@/contexts/CartContext';

interface CourseCardProps {
    course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
    const { addToCart, removeFromCart, isInCart, cartItems } = useCart();
    const [expanded, setExpanded] = useState(false);
    const inCart = isInCart(course.number);
    const isCartFull = cartItems.length >= 7;

    const handleCartToggle = () => {
        if (inCart) {
            removeFromCart(course.number);
        } else if (!isCartFull) {
            addToCart(course);
        }
    };

    return (
        <Card className={`h-full flex flex-col transition-all duration-300 hover:shadow-md ${inCart ? 'opacity-75 ring-2 ring-primary/20' : ''}`}>
            <CardHeader className="pb-4">
                <div className="flex justify-between items-start gap-3">
                    <CardTitle className="text-xl font-semibold leading-tight">
                        {"CIS"} {course.number}
                    </CardTitle>
                </div>
            </CardHeader>

            <CardContent className="space-y-4">
                <div className="text-lg font-medium">{course.title}</div>
                <div className="text-sm text-foreground">
                    {expanded ? course.description : `${course.description.slice(0, 80)}...`}
                    <button
                        onClick={() => setExpanded(!expanded)}
                        className="ml-2 text-primary hover:underline font-medium"
                    >
                        {expanded ? 'Show less' : 'Read more'}
                    </button>
                </div>
                {course.prereqs !== null && (
                    <div className="text-sm">
                        <span className="font-medium text-muted-foreground">Prerequisites: </span>
                        <span className="text-foreground">
                            {Array.isArray(course.prereqs) && course.prereqs.length > 0
                                ? course.prereqs.join(', ')
                                : 'None'}
                        </span>
                    </div>
                )}
            </CardContent>

            <CardFooter className="pt-4 mt-auto flex items-center justify-between">
                <Button
                    onClick={handleCartToggle}
                    disabled={!inCart && isCartFull}
                    className={`
        transition-all duration-300
        ${inCart
                        ? 'bg-purple-700 text-white hover:bg-purple-800'
                        : isCartFull
                            ? 'opacity-50 cursor-not-allowed'
                            : 'bg-purple-600 text-white hover:bg-purple-700 hover:shadow-md'
                    }
    `}
                >
                    {inCart ? (
                        <>
                            <Check className="mr-2 h-4 w-4" />
                            Added
                        </>
                    ) : (
                        <>
                            <Plus className="mr-2 h-4 w-4" />
                            Add to Cart
                        </>
                    )}
                </Button>
            </CardFooter>
        </Card>
    );
};

export default CourseCard;