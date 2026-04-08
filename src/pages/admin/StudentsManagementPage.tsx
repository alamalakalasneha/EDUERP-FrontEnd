import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Search, Plus, Edit, Trash2, Filter, Download, UserPlus } from "lucide-react";

const students = [
  { id: 1, name: "John Smith", studentId: "2021CS101", department: "Computer Science", semester: 5, cgpa: 8.5, status: "active", email: "john@college.edu", phone: "+1234567890" },
  { id: 2, name: "Jane Doe", studentId: "2021EC102", department: "Electronics", semester: 5, cgpa: 8.8, status: "active", email: "jane@college.edu", phone: "+1234567891" },
  { id: 3, name: "Mike Johnson", studentId: "2021ME103", department: "Mechanical", semester: 5, cgpa: 7.9, status: "active", email: "mike@college.edu", phone: "+1234567892" },
  { id: 4, name: "Sarah Williams", studentId: "2021CE104", department: "Civil", semester: 5, cgpa: 9.0, status: "active", email: "sarah@college.edu", phone: "+1234567893" },
  { id: 5, name: "Robert Brown", studentId: "2022CS105", department: "Computer Science", semester: 3, cgpa: 8.2, status: "active", email: "robert@college.edu", phone: "+1234567894" },
  { id: 6, name: "Emily Davis", studentId: "2022EC106", department: "Electronics", semester: 3, cgpa: 8.7, status: "suspended", email: "emily@college.edu", phone: "+1234567895" },
];

export function StudentsManagementPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl text-gray-800 mb-2">Students Management</h2>
        <p className="text-gray-600">Manage and track all student information</p>
      </div>

      {/* Action Bar */}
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
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button className="bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-700 hover:to-teal-700" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Student
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Total Students</p>
            <p className="text-2xl text-gray-800">{students.length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Active</p>
            <p className="text-2xl text-gray-800">{students.filter(s => s.status === "active").length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Average CGPA</p>
            <p className="text-2xl text-gray-800">
              {(students.reduce((sum, s) => sum + s.cgpa, 0) / students.length).toFixed(2)}
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">New This Month</p>
            <p className="text-2xl text-gray-800">24</p>
          </CardContent>
        </Card>
      </div>

      {/* Students Table */}
      <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-lg flex items-center space-x-2">
            <UserPlus className="w-5 h-5 text-indigo-600" />
            <span>All Students ({filteredStudents.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredStudents.map((student) => (
              <div key={student.id} className="p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 flex-1">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={`/api/placeholder/48/48`} />
                      <AvatarFallback>{student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-1">
                        <h4 className="text-gray-800">{student.name}</h4>
                        <Badge variant="outline" className="text-xs">{student.studentId}</Badge>
                        <Badge 
                          variant={student.status === "active" ? "secondary" : "destructive"}
                          className="text-xs"
                        >
                          {student.status}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-6 text-sm text-gray-600">
                        <span>{student.department}</span>
                        <span>Semester {student.semester}</span>
                        <span>CGPA: {student.cgpa}</span>
                        <span>{student.email}</span>
                        <span>{student.phone}</span>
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
