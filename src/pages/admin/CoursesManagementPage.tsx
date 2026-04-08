import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { Search, Plus, Edit, Trash2, Filter, BookOpen, Users } from "lucide-react";

const courses = [
  { id: 1, code: "CS501", name: "Data Structures & Algorithms", department: "Computer Science", credits: 4, semester: 5, faculty: "Dr. Robert Smith", students: 68, status: "active" },
  { id: 2, code: "EC401", name: "Digital Signal Processing", department: "Electronics", credits: 4, semester: 4, faculty: "Dr. Emily Johnson", students: 52, status: "active" },
  { id: 3, code: "ME502", name: "Thermodynamics", department: "Mechanical", credits: 3, semester: 5, faculty: "Prof. Michael Brown", students: 58, status: "active" },
  { id: 4, code: "CE403", name: "Structural Analysis", department: "Civil", credits: 4, semester: 4, faculty: "Dr. Sarah Williams", students: 45, status: "active" },
  { id: 5, code: "CS601", name: "Machine Learning", department: "Computer Science", credits: 4, semester: 6, faculty: "Dr. Robert Smith", students: 72, status: "active" },
  { id: 6, code: "EC502", name: "VLSI Design", department: "Electronics", credits: 3, semester: 5, faculty: "Dr. Jennifer Davis", students: 48, status: "inactive" },
];

export function CoursesManagementPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCourses = courses.filter(course =>
    course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl text-gray-800 mb-2">Courses Management</h2>
        <p className="text-gray-600">Manage course catalog and assignments</p>
      </div>

      {/* Action Bar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-80 bg-white border-gray-200"
            />
          </div>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>
        <Button className="bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-700 hover:to-teal-700" size="sm">
          <Plus className="w-4 h-4 mr-2" />
          Add Course
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Total Courses</p>
            <p className="text-2xl text-gray-800">{courses.length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Active Courses</p>
            <p className="text-2xl text-gray-800">{courses.filter(c => c.status === "active").length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Total Enrollments</p>
            <p className="text-2xl text-gray-800">{courses.reduce((sum, c) => sum + c.students, 0)}</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Total Credits</p>
            <p className="text-2xl text-gray-800">{courses.reduce((sum, c) => sum + c.credits, 0)}</p>
          </CardContent>
        </Card>
      </div>

      {/* Courses Table */}
      <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-lg flex items-center space-x-2">
            <BookOpen className="w-5 h-5 text-indigo-600" />
            <span>All Courses ({filteredCourses.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredCourses.map((course) => (
              <div key={course.id} className="p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="text-gray-800">{course.name}</h4>
                      <Badge variant="outline" className="text-xs">{course.code}</Badge>
                      <Badge 
                        variant={course.status === "active" ? "secondary" : "destructive"}
                        className="text-xs"
                      >
                        {course.status}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm text-gray-600">
                      <div>
                        <span className="text-gray-500">Department:</span>
                        <p className="text-gray-800">{course.department}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Credits:</span>
                        <p className="text-gray-800">{course.credits}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Semester:</span>
                        <p className="text-gray-800">{course.semester}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Faculty:</span>
                        <p className="text-gray-800">{course.faculty}</p>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4 text-indigo-600" />
                        <span className="text-gray-800">{course.students} Students</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
