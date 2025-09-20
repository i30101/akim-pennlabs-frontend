import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle, Download, ArrowLeft, Calendar, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Course } from '@/contexts/CartContext';
import coursesData from '@/data/courses.json';

const Receipt: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [purchasedCourses, setPurchasedCourses] = useState<Course[]>([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const courseIds = searchParams.get('courses');
    const totalParam = searchParams.get('total');
    
    if (courseIds) {
    const ids = courseIds.split(',').map(id => parseInt(id, 10));
      const courses = coursesData.filter((course: Course) => ids.includes(course.number));
      setPurchasedCourses(courses);
    }
    
    if (totalParam) {
      setTotal(parseInt(totalParam));
    }
  }, [searchParams]);

  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const totalCredits = purchasedCourses.reduce((sum, course) => sum + 1, 0);

  if (purchasedCourses.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Receipt not found</h2>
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
            <h1 className="text-2xl font-bold">Purchase Receipt</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="mb-8">
          <CardHeader className="text-center border-b">
            <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-success/10 flex items-center justify-center">
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
            <CardTitle className="text-2xl text-success">Payment Successful!</CardTitle>
            <p className="text-muted-foreground mt-2">
              Thank you for your purchase. You now have access to your selected courses.
            </p>
          </CardHeader>
          
          <CardContent className="pt-6">
            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Order Date:</span>
                <span className="font-medium">{currentDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Transaction ID:</span>
                <span className="font-medium">TXN-{Date.now().toString().slice(-8)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Payment Method:</span>
                <span className="font-medium">Credit Card (****3456)</span>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Course Details</h3>
              
              {purchasedCourses.map((course, index) => (
                <div key={course.number} className="flex justify-between items-start py-3 border-b last:border-b-0">
                  <div className="flex-1">
                    <h4 className="font-semibold">{"CIS"} {course.number}</h4>
                  </div>
                </div>
              ))}
            </div>

            <Separator className="my-6" />

            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Total Courses:</span>
                <span className="font-semibold">{purchasedCourses.length}</span>
              </div>
              <div className="flex justify-between">
                <span>Total Credits:</span>
                <span className="font-semibold">{totalCredits}</span>
              </div>
              <div className="flex justify-between text-lg font-bold">
                <span>Total Amount:</span>
                <span className="text-primary">${total.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <Button variant="outline" className="flex-1">
                <Download className="mr-2 h-4 w-4" />
                Download Receipt
              </Button>
          <Button onClick={() => navigate('/')} className="flex-1">
                Continue Shopping
              </Button>
            </div>

            <div className="mt-6 p-4 bg-muted/50 rounded-lg">
              <h4 className="font-semibold mb-2">What's Next?</h4>
              <p className="text-sm text-muted-foreground">
                You can access your courses through your student portal. Course materials will be available within 24 hours.
              </p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Receipt;