import React, { useState, useMemo } from 'react';
import { Filter } from 'lucide-react';
import CourseCard from '@/components/CourseCard';
import Header from '@/components/Header';
import { Course } from '@/contexts/CartContext';
import coursesData from '@/data/courses.json';

const Courses: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const courses: Course[] = coursesData;

    const filteredCourses = useMemo(() => {
        return courses.filter(course => {
            const search = searchTerm.trim().toLowerCase();
            const courseNumberStr = course.number.toString();
            // If search is numeric, check if it's contained in the course number
            if (search && !isNaN(Number(search))) {
                if (courseNumberStr.includes(search)) return true;
            }
            // Otherwise, match title or description
            return (
                course.title.toLowerCase().includes(search) ||
                course.description.toLowerCase().includes(search)
            );
        });
    }, [courses, searchTerm, selectedCategory]);

  return (
    <div className="min-h-screen bg-background">
      <Header
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Explore Courses</h2>
          <p className="text-muted-foreground">
            Discover amazing courses from top instructors.
            {filteredCourses.length !== courses.length && (
              <span className="ml-1">
                Showing {filteredCourses.length} of {courses.length} courses.
              </span>
            )}
          </p>
        </div>

        {filteredCourses.length === 0 ? (
          <div className="text-center py-12">
            <Filter className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No courses found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search terms or filters to find what you're looking for.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <CourseCard key={course.number} course={course} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Courses;