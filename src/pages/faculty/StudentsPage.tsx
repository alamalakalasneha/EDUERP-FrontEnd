import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Progress } from "../../components/ui/progress";
import { 
  Users, 
  Search, 
  Filter,
  Download,
  Eye,
  Mail,
  Phone
} from "lucide-react";

const courses = [
  { id: 1, name: "All Courses", code: "all" },
  { id: 2, name: "Data Structures & Algorithms", code: "CS301" },
  { id: 3, name: "Database Management Systems", code: "CS302" },
  { id: 4, name: "Operating Systems", code: "CS303" },
];

const students = [
  { 
    id: 1, 
    name: "John Smith", 
    rollNo: "2021CS101", 
    course: "CS301",
    email: "john@college.edu",
    phone: "+1234567890",
    attendance: 85,
    assignments: 8,
    totalAssignments: 10,
    avgMarks: 82,
    cgpa: 8.5
  },
  { 
    id: 2, 
    name: "Jane Doe", 
    rollNo: "2021CS102", 
    course: "CS301",
    email: "jane@college.edu",
    phone: "+1234567891",
    attendance: 90,
    assignments: 10,
    totalAssignments: 10,
    avgMarks: 88,
    cgpa: 8.8
  },
  { 
    id: 3, 
    name: "Mike Johnson", 
    rollNo: "2021CS103", 
    course: "CS301",
    email: "mike@college.edu",
    phone: "+1234567892",
    attendance: 78,
    assignments: 7,
    totalAssignments: 10,
    avgMarks: 75,
    cgpa: 7.9
  },
  { 
    id: 4, 
    name: "Sarah Williams", 
    rollNo: "2021CS104", 
    course: "CS301",
    email: "sarah@college.edu",
    phone: "+1234567893",
    attendance: 92,
    assignments: 10,
    totalAssignments: 10,
    avgMarks: 90,
    cgpa: 9.0
  },
  { 
    id: 5, 
    name: "Robert Brown", 
    rollNo: "2021CS105", 
    course: "CS302",
    email: "robert@college.edu",
    phone: "+1234567894",
    attendance: 88,
    assignments: 9,
    totalAssignments: 10,
    avgMarks: 84,
    cgpa: 8.2
  },
];

export function StudentsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("all");

  const filteredStudents = students.filter(student => {
    const matchesSearch = 
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.rollNo.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCourse = selectedCourse === "all" || student.course === selectedCourse;
    return matchesSearch && matchesCourse;
  });

  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl text-gray-800 mb-2">My Students</h2>
        <p className="text-gray-600">View and manage student records</p>
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search students..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-80 bg-white border-gray-200"
            />
          </div>
          <Select value={selectedCourse} onValueChange={setSelectedCourse}>
            <SelectTrigger className="w-60">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {courses.map((course) => (
                <SelectItem key={course.id} value={course.code}>
                  {course.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2" />
          Export Data
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600 mb-1">Total Students</p>
            <p className="text-2xl text-gray-800">{filteredStudents.length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600 mb-1">Avg Attendance</p>
            <p className="text-2xl text-gray-800">
              {Math.round(filteredStudents.reduce((sum, s) => sum + s.attendance, 0) / filteredStudents.length)}%
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600 mb-1">Avg Marks</p>
            <p className="text-2xl text-gray-800">
              {Math.round(filteredStudents.reduce((sum, s) => sum + s.avgMarks, 0) / filteredStudents.length)}%
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600 mb-1">Avg CGPA</p>
            <p className="text-2xl text-gray-800">
              {(filteredStudents.reduce((sum, s) => sum + s.cgpa, 0) / filteredStudents.length).toFixed(2)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Students List */}
      <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-lg flex items-center space-x-2">
            <Users className="w-5 h-5 text-blue-600" />
            <span>Student Records ({filteredStudents.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredStudents.map((student) => (
              <div key={student.id} className="p-4 rounded-lg bg-gradient-to-r from-blue-50 to-teal-50 hover:from-blue-100 hover:to-teal-100 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={`/api/placeholder/48/48`} />
                      <AvatarFallback>{student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="text-gray-800">{student.name}</h4>
                        <Badge variant="outline" className="text-xs">{student.rollNo}</Badge>
                        <Badge variant="secondary" className="text-xs">{student.course}</Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-3">
                        <div>
                          <p className="text-xs text-gray-600 mb-1">Attendance</p>
                          <div className="flex items-center space-x-2">
                            <Progress value={student.attendance} className="h-2 flex-1" />
                            <span className="text-xs text-gray-800">{student.attendance}%</span>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600 mb-1">Assignments</p>
                          <p className="text-sm text-gray-800">{student.assignments}/{student.totalAssignments}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600 mb-1">Avg Marks</p>
                          <p className="text-sm text-gray-800">{student.avgMarks}%</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600 mb-1">CGPA</p>
                          <p className="text-sm text-gray-800">{student.cgpa}</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4 text-xs text-gray-600">
                        <div className="flex items-center space-x-1">
                          <Mail className="w-3 h-3" />
                          <span>{student.email}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Phone className="w-3 h-3" />
                          <span>{student.phone}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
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
