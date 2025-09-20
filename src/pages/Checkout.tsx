import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {ArrowLeft} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {Card, CardContent, CardFooter, CardHeader, CardTitle} from '@/components/ui/card';
import { Course, useCart } from '@/contexts/CartContext';
import coursesData from '@/data/courses.json';

const Checkout: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const [checkoutCourses, setCheckoutCourses] = useState<Course[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const courseIds = searchParams.get('courses');
    if (courseIds) {
        const ids = courseIds.split(',').map(id => parseInt(id, 10));
        const courses = coursesData.filter((course: Course) => ids.includes(course.number));
      setCheckoutCourses(courses);
    }
  }, [searchParams]);

  const totalCredits = checkoutCourses.reduce((sum, course) => sum + 1, 0);

  const handleCheckout = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Clear cart and redirect to receipt
    clearCart();
    const courseIds = checkoutCourses.map(course => course.number).join(',');
  };

  if (checkoutCourses.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">No courses to checkout</h2>
          <Button onClick={() => navigate('/')}>
            Return to Courses
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate('/')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Courses
            </Button>
            <h1 className="text-2xl font-bold">Checkout</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="grid md:grid-cols-1 gap-8">
          <div>
            <h2 className="text-xl font-semibold mb-6">Course Cart Summary</h2>
            <div className="space-y-4">
              {checkoutCourses.map((course) => (
                <Card key={course.number}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">{"CIS"} {course.number}</h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          {course.title}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Checkout;