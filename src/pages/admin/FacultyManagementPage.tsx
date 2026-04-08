import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Search, Plus, Edit, Trash2, Filter, Download, GraduationCap } from "lucide-react";

const faculty = [
  { id: 1, name: "Dr. Robert Smith", facultyId: "FAC001", department: "Computer Science", designation: "Professor", experience: 15, qualification: "PhD", status: "active", email: "robert.smith@college.edu", courses: 3 },
  { id: 2, name: "Dr. Emily Johnson", facultyId: "FAC002", department: "Electronics", designation: "Associate Professor", experience: 10, qualification: "PhD", status: "active", email: "emily.j@college.edu", courses: 2 },
  { id: 3, name: "Prof. Michael Brown", facultyId: "FAC003", department: "Mechanical", designation: "Assistant Professor", experience: 7, qualification: "M.Tech", status: "active", email: "michael.b@college.edu", courses: 4 },
  { id: 4, name: "Dr. Sarah Williams", facultyId: "FAC004", department: "Civil", designation: "Professor", experience: 18, qualification: "PhD", status: "active", email: "sarah.w@college.edu", courses: 2 },
  { id: 5, name: "Prof. David Lee", facultyId: "FAC005", department: "Computer Science", designation: "Assistant Professor", experience: 5, qualification: "M.Tech", status: "on-leave", email: "david.l@college.edu", courses: 3 },
  { id: 6, name: "Dr. Jennifer Davis", facultyId: "FAC006", department: "Electronics", designation: "Associate Professor", experience: 12, qualification: "PhD", status: "active", email: "jennifer.d@college.edu", courses: 3 },
];

export function FacultyManagementPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaculty = faculty.filter(f =>
    f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.facultyId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl text-gray-800 mb-2">Faculty Management</h2>
        <p className="text-gray-600">Manage faculty members and their assignments</p>
      </div>

      {/* Action Bar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search faculty..."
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
            Add Faculty
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Total Faculty</p>
            <p className="text-2xl text-gray-800">{faculty.length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Professors</p>
            <p className="text-2xl text-gray-800">{faculty.filter(f => f.designation === "Professor").length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">On Leave</p>
            <p className="text-2xl text-gray-800">{faculty.filter(f => f.status === "on-leave").length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Avg Experience</p>
            <p className="text-2xl text-gray-800">
              {Math.round(faculty.reduce((sum, f) => sum + f.experience, 0) / faculty.length)} years
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Faculty Table */}
      <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-lg flex items-center space-x-2">
            <GraduationCap className="w-5 h-5 text-indigo-600" />
            <span>All Faculty ({filteredFaculty.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredFaculty.map((member) => (
              <div key={member.id} className="p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 flex-1">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={`/api/placeholder/48/48`} />
                      <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-1">
                        <h4 className="text-gray-800">{member.name}</h4>
                        <Badge variant="outline" className="text-xs">{member.facultyId}</Badge>
                        <Badge variant="secondary" className="text-xs bg-purple-100 text-purple-800">
                          {member.qualification}
                        </Badge>
                        <Badge 
                          variant={member.status === "active" ? "secondary" : "destructive"}
                          className="text-xs"
                        >
                          {member.status}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-6 text-sm text-gray-600">
                        <span>{member.department}</span>
                        <span>{member.designation}</span>
                        <span>{member.experience} years exp</span>
                        <span>{member.courses} courses</span>
                        <span>{member.email}</span>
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
