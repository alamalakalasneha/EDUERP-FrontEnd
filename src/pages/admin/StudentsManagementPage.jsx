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

  const averageCgpa = (students.reduce((sum, s) => sum + s.cgpa, 0) / students.length).toFixed(2);

  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Students Management</h2>
        <p className="text-gray-600">Manage and track all student information</p>
      </div>

      {/* Action Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search students..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-full md:w-80 bg-white border-gray-200 focus:ring-indigo-500"
            />
          </div>
          <Button variant="outline" size="sm" className="border-gray-200">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" className="border-gray-200">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button className="bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-700 hover:to-teal-700 text-white shadow-sm" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Student
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-gray-600">Total Students</p>
            <p className="text-2xl font-bold text-gray-800">{students.length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-gray-600">Active</p>
            <p className="text-2xl font-bold text-green-600">{students.filter(s => s.status === "active").length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-gray-600">Average CGPA</p>
            <p className="text-2xl font-bold text-indigo-600">{averageCgpa}</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-gray-600">New This Month</p>
            <p className="text-2xl font-bold text-teal-600">24</p>
          </CardContent>
        </Card>
      </div>

      {/* Students Table */}
      <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm overflow-hidden">
        <CardHeader className="border-b border-gray-50 bg-white/50">
          <CardTitle className="text-lg font-semibold flex items-center space-x-2">
            <UserPlus className="w-5 h-5 text-indigo-600" />
            <span>All Students ({filteredStudents.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-gray-100">
            {filteredStudents.map((student) => (
              <div key={student.id} className="p-4 hover:bg-indigo-50/30 transition-colors">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-center space-x-4 flex-1">
                    <Avatar className="w-12 h-12 border border-gray-100 shadow-sm">
                      <AvatarImage src={`/api/placeholder/48/48`} />
                      <AvatarFallback className="bg-indigo-100 text-indigo-700 font-bold">
                        {student.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h4 className="font-bold text-gray-800 truncate">{student.name}</h4>
                        <Badge variant="outline" className="text-[10px] uppercase tracking-wider font-semibold bg-white">
                          {student.studentId}
                        </Badge>
                        <Badge 
                          variant={student.status === "active" ? "secondary" : "destructive"}
                          className={`text-[10px] uppercase px-2 ${student.status === "active" ? "bg-green-100 text-green-700 hover:bg-green-100" : ""}`}
                        >
                          {student.status}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500 font-medium">
                        <span className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-600">{student.department}</span>
                        <span className="flex items-center">Semester {student.semester}</span>
                        <span className="flex items-center font-bold text-indigo-600">CGPA: {student.cgpa}</span>
                        <span className="hidden sm:inline">{student.email}</span>
                        <span className="hidden sm:inline">{student.phone}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 ml-16 lg:ml-0">
                    <Button variant="outline" size="sm" className="h-8 w-8 p-0 border-gray-200 hover:text-indigo-600">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="h-8 w-8 p-0 border-gray-200 hover:bg-red-50 hover:text-red-500">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            {filteredStudents.length === 0 && (
              <div className="p-8 text-center text-gray-500 italic">
                No students found matching your search.
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}