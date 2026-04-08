import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { Progress } from "../../components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { 
  BookOpen, 
  Users, 
  Search, 
  Plus,
  FileText,
  Video,
  Upload,
  Download
} from "lucide-react";

const courses = [
  { 
    id: 1, 
    name: "Data Structures & Algorithms", 
    code: "CS301", 
    semester: "Fall 2024",
    students: 45, 
    attendance: 85,
    syllabus: "DSA Syllabus.pdf",
    materials: 12,
    assignments: 5,
    lectures: 24
  },
  { 
    id: 2, 
    name: "Database Management Systems", 
    code: "CS302", 
    semester: "Fall 2024",
    students: 42, 
    attendance: 88,
    syllabus: "DBMS Syllabus.pdf",
    materials: 10,
    assignments: 4,
    lectures: 22
  },
  { 
    id: 3, 
    name: "Operating Systems", 
    code: "CS303", 
    semester: "Fall 2024",
    students: 38, 
    attendance: 82,
    syllabus: "OS Syllabus.pdf",
    materials: 15,
    assignments: 6,
    lectures: 26
  },
  { 
    id: 4, 
    name: "Computer Networks", 
    code: "CS304", 
    semester: "Fall 2024",
    students: 40, 
    attendance: 86,
    syllabus: "CN Syllabus.pdf",
    materials: 11,
    assignments: 4,
    lectures: 20
  },
  { 
    id: 5, 
    name: "Software Engineering", 
    code: "CS305", 
    semester: "Fall 2024",
    students: 44, 
    attendance: 84,
    syllabus: "SE Syllabus.pdf",
    materials: 13,
    assignments: 5,
    lectures: 23
  },
  { 
    id: 6, 
    name: "Web Technologies", 
    code: "CS306", 
    semester: "Fall 2024",
    students: 36, 
    attendance: 90,
    syllabus: "WT Syllabus.pdf",
    materials: 14,
    assignments: 6,
    lectures: 25
  },
];

export function MyCoursesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(courses[0]);

  const filteredCourses = courses.filter(course =>
    course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl text-gray-800 mb-2">My Courses</h2>
        <p className="text-gray-600">Manage your courses and teaching materials</p>
      </div>

      {/* Search Bar */}
      <div className="flex items-center justify-between mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 w-80 bg-white border-gray-200"
          />
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700">
          <Plus className="w-4 h-4 mr-2" />
          Add Course
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Course List */}
        <div className="lg:col-span-1">
          <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">All Courses ({filteredCourses.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {filteredCourses.map((course) => (
                  <button
                    key={course.id}
                    onClick={() => setSelectedCourse(course)}
                    className={`w-full p-3 rounded-lg text-left transition-colors ${
                      selectedCourse.id === course.id
                        ? "bg-gradient-to-r from-blue-500 to-teal-500 text-white"
                        : "bg-gray-50 hover:bg-gray-100"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">{course.code}</span>
                      <Badge variant={selectedCourse.id === course.id ? "secondary" : "outline"} className="text-xs">
                        {course.students}
                      </Badge>
                    </div>
                    <p className={`text-xs ${selectedCourse.id === course.id ? "text-white/90" : "text-gray-600"}`}>
                      {course.name}
                    </p>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Course Details */}
        <div className="lg:col-span-2">
          <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl">{selectedCourse.name}</CardTitle>
                  <p className="text-sm text-gray-600 mt-1">{selectedCourse.code} • {selectedCourse.semester}</p>
                </div>
                <Badge className="bg-gradient-to-r from-blue-600 to-teal-600">
                  {selectedCourse.students} Students
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="overview">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="materials">Materials</TabsTrigger>
                  <TabsTrigger value="assignments">Assignments</TabsTrigger>
                  <TabsTrigger value="students">Students</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4 mt-4">
                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-gradient-to-r from-blue-50 to-teal-50">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Average Attendance</span>
                        <span className="text-lg font-semibold text-gray-800">{selectedCourse.attendance}%</span>
                      </div>
                      <Progress value={selectedCourse.attendance} className="h-2" />
                    </div>
                    <div className="p-4 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Lectures Completed</span>
                        <span className="text-lg font-semibold text-gray-800">{selectedCourse.lectures}/30</span>
                      </div>
                      <Progress value={(selectedCourse.lectures / 30) * 100} className="h-2" />
                    </div>
                  </div>

                  {/* Course Info */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 rounded-lg bg-gray-50 text-center">
                      <FileText className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                      <p className="text-2xl text-gray-800 mb-1">{selectedCourse.materials}</p>
                      <p className="text-xs text-gray-600">Materials</p>
                    </div>
                    <div className="p-4 rounded-lg bg-gray-50 text-center">
                      <BookOpen className="w-6 h-6 text-teal-600 mx-auto mb-2" />
                      <p className="text-2xl text-gray-800 mb-1">{selectedCourse.assignments}</p>
                      <p className="text-xs text-gray-600">Assignments</p>
                    </div>
                    <div className="p-4 rounded-lg bg-gray-50 text-center">
                      <Video className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                      <p className="text-2xl text-gray-800 mb-1">{selectedCourse.lectures}</p>
                      <p className="text-xs text-gray-600">Lectures</p>
                    </div>
                  </div>

                  {/* Syllabus */}
                  <div className="p-4 rounded-lg border border-gray-200 bg-white">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <FileText className="w-5 h-5 text-gray-600" />
                        <div>
                          <p className="text-sm text-gray-800">Course Syllabus</p>
                          <p className="text-xs text-gray-600">{selectedCourse.syllabus}</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="materials" className="space-y-3 mt-4">
                  <div className="flex justify-end">
                    <Button className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700">
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Material
                    </Button>
                  </div>
                  {[
                    { name: "Lecture 1 - Introduction.pdf", date: "Oct 15, 2024", size: "2.4 MB" },
                    { name: "Lecture 2 - Arrays & Linked Lists.pdf", date: "Oct 18, 2024", size: "3.1 MB" },
                    { name: "Lecture 3 - Stacks & Queues.pdf", date: "Oct 22, 2024", size: "2.8 MB" },
                    { name: "Lab Manual.pdf", date: "Oct 10, 2024", size: "5.2 MB" },
                  ].map((material, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-gray-50 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <FileText className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="text-sm text-gray-800">{material.name}</p>
                          <p className="text-xs text-gray-600">{material.date} • {material.size}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="assignments" className="space-y-3 mt-4">
                  <div className="flex justify-end">
                    <Button className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700">
                      <Plus className="w-4 h-4 mr-2" />
                      Create Assignment
                    </Button>
                  </div>
                  {[
                    { name: "Assignment 1 - Searching Algorithms", due: "Oct 25, 2024", submitted: 42, total: 45 },
                    { name: "Assignment 2 - Sorting Algorithms", due: "Nov 5, 2024", submitted: 38, total: 45 },
                    { name: "Assignment 3 - Tree Traversals", due: "Nov 15, 2024", submitted: 25, total: 45 },
                  ].map((assignment, idx) => (
                    <div key={idx} className="p-4 rounded-lg bg-gradient-to-r from-blue-50 to-teal-50">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm text-gray-800">{assignment.name}</h4>
                        <Badge variant="outline">Due: {assignment.due}</Badge>
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-600">
                        <span>Submitted: {assignment.submitted}/{assignment.total}</span>
                        <Progress value={(assignment.submitted / assignment.total) * 100} className="w-24 h-2" />
                      </div>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="students" className="space-y-3 mt-4">
                  <div className="flex items-center justify-between">
                    <Input placeholder="Search students..." className="w-64" />
                    <Button variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      Export List
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600">{selectedCourse.students} students enrolled</p>
                  <div className="space-y-2">
                    {["John Smith", "Jane Doe", "Mike Johnson", "Sarah Williams", "Robert Brown"].map((student, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-gray-50 flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center text-white text-sm">
                            {student.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <p className="text-sm text-gray-800">{student}</p>
                            <p className="text-xs text-gray-600">2021CS{100 + idx}</p>
                          </div>
                        </div>
                        <Badge variant="secondary">Active</Badge>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
