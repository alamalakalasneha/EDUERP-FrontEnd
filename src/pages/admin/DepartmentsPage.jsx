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
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Departments</h2>
        <p className="text-gray-600">Manage academic departments and resources</p>
      </div>

      {/* Action Bar */}
      <div className="flex justify-end mb-6">
        <Button className="bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-700 hover:to-teal-700 text-white" size="sm">
          <Plus className="w-4 h-4 mr-2" />
          Add Department
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-gray-600">Total Departments</p>
            <p className="text-2xl font-bold text-gray-800">{departments.length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-gray-600">Total Students</p>
            <p className="text-2xl font-bold text-indigo-600">
              {departments.reduce((sum, d) => sum + d.students, 0).toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-gray-600">Total Faculty</p>
            <p className="text-2xl font-bold text-purple-600">
              {departments.reduce((sum, d) => sum + d.faculty, 0)}
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-gray-600">Total Labs</p>
            <p className="text-2xl font-bold text-teal-600">
              {departments.reduce((sum, d) => sum + d.labs, 0)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Departments List */}
      <div className="space-y-4">
        {departments.map((dept) => (
          <Card key={dept.id} className="shadow-md border-0 bg-white/80 backdrop-blur-sm overflow-hidden hover:ring-1 hover:ring-indigo-100 transition-all">
            <CardHeader className="pb-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100">
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-bold text-gray-800">{dept.name}</CardTitle>
                    <div className="flex flex-wrap items-center gap-3 mt-1">
                      <Badge variant="outline" className="bg-white text-indigo-600 border-indigo-100">
                        {dept.code}
                      </Badge>
                      <span className="text-sm font-medium text-gray-600">
                        <span className="text-gray-400">HOD:</span> {dept.hod}
                      </span>
                      <Badge 
                        variant="secondary" 
                        className={`text-xs uppercase ${dept.status === "active" ? "bg-green-100 text-green-700" : ""}`}
                      >
                        {dept.status}
                      </Badge>
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="hover:bg-indigo-50 hover:text-indigo-600 border-gray-200">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Details
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Students</p>
                    <p className="text-lg font-bold text-gray-800">{dept.students}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Faculty</p>
                    <p className="text-lg font-bold text-gray-800">{dept.faculty}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Courses</p>
                    <p className="text-lg font-bold text-gray-800">{dept.courses}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Labs</p>
                    <p className="text-lg font-bold text-gray-800">{dept.labs}</p>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-4 rounded-xl bg-gray-50/50 border border-gray-100">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-500">Budget Allocation</span>
                    <span className="text-sm font-bold text-gray-800">{dept.budget}</span>
                  </div>
                  <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 w-full opacity-20"></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-500">Resource Utilization</span>
                    <span className="text-sm font-bold text-gray-800">{dept.utilization}%</span>
                  </div>
                  <Progress value={dept.utilization} className="h-2 bg-gray-200" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}