import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Progress } from "../../components/ui/progress";
import { Plus, Edit, Users, GraduationCap, BookOpen, Building2 } from "lucide-react";

const departments = [
  { 
    id: 1, 
    name: "Computer Science & Engineering", 
    code: "CSE",
    hod: "Dr. Robert Smith",
    students: 680,
    faculty: 42,
    courses: 28,
    labs: 8,
    budget: "₹85L",
    utilization: 92,
    status: "active"
  },
  { 
    id: 2, 
    name: "Electronics & Communication", 
    code: "ECE",
    hod: "Dr. Emily Johnson",
    students: 520,
    faculty: 35,
    courses: 24,
    labs: 6,
    budget: "₹72L",
    utilization: 88,
    status: "active"
  },
  { 
    id: 3, 
    name: "Mechanical Engineering", 
    code: "ME",
    hod: "Prof. Michael Brown",
    students: 580,
    faculty: 38,
    courses: 26,
    labs: 7,
    budget: "₹78L",
    utilization: 85,
    status: "active"
  },
  { 
    id: 4, 
    name: "Civil Engineering", 
    code: "CE",
    hod: "Dr. Sarah Williams",
    students: 450,
    faculty: 32,
    courses: 22,
    labs: 5,
    budget: "₹65L",
    utilization: 82,
    status: "active"
  },
  { 
    id: 5, 
    name: "Electrical Engineering", 
    code: "EE",
    hod: "Dr. David Anderson",
    students: 615,
    faculty: 39,
    courses: 25,
    labs: 7,
    budget: "₹75L",
    utilization: 90,
    status: "active"
  },
];

export function DepartmentsPage() {
  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl text-gray-800 mb-2">Departments</h2>
        <p className="text-gray-600">Manage academic departments and resources</p>
      </div>

      {/* Action Bar */}
      <div className="flex justify-end mb-6">
        <Button className="bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-700 hover:to-teal-700" size="sm">
          <Plus className="w-4 h-4 mr-2" />
          Add Department
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Total Departments</p>
            <p className="text-2xl text-gray-800">{departments.length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Total Students</p>
            <p className="text-2xl text-gray-800">{departments.reduce((sum, d) => sum + d.students, 0)}</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Total Faculty</p>
            <p className="text-2xl text-gray-800">{departments.reduce((sum, d) => sum + d.faculty, 0)}</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Total Labs</p>
            <p className="text-2xl text-gray-800">{departments.reduce((sum, d) => sum + d.labs, 0)}</p>
          </CardContent>
        </Card>
      </div>

      {/* Departments List */}
      <div className="space-y-4">
        {departments.map((dept) => (
          <Card key={dept.id} className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-teal-500 rounded-lg flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{dept.name}</CardTitle>
                    <div className="flex items-center space-x-3 mt-1">
                      <Badge variant="outline" className="text-xs">{dept.code}</Badge>
                      <span className="text-sm text-gray-600">HOD: {dept.hod}</span>
                      <Badge variant="secondary" className="text-xs">{dept.status}</Badge>
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Students</p>
                    <p className="text-lg text-gray-800">{dept.students}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Faculty</p>
                    <p className="text-lg text-gray-800">{dept.faculty}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Courses</p>
                    <p className="text-lg text-gray-800">{dept.courses}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Labs</p>
                    <p className="text-lg text-gray-800">{dept.labs}</p>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Budget Allocation</span>
                    <span className="text-sm text-gray-800">{dept.budget}</span>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Resource Utilization</span>
                    <span className="text-sm text-gray-800">{dept.utilization}%</span>
                  </div>
                  <Progress value={dept.utilization} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
