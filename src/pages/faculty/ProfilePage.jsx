import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Badge } from "../../components/ui/badge";
import { Separator } from "../../components/ui/separator";
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  Briefcase,
  GraduationCap,
  Award,
  Edit,
  Save
} from "lucide-react";

export function ProfilePage() {
  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl text-gray-800 mb-2">Faculty Profile</h2>
        <p className="text-gray-600">View and manage your profile information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Overview */}
        <div className="space-y-6">
          <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center">
                <Avatar className="w-24 h-24 mb-4">
                  <AvatarImage src="/api/placeholder/96/96" />
                  <AvatarFallback className="text-2xl">RS</AvatarFallback>
                </Avatar>
                <h3 className="text-xl text-gray-800 mb-1">Dr. Robert Smith</h3>
                <p className="text-sm text-gray-600 mb-3">Associate Professor</p>
                <Badge className="bg-gradient-to-r from-blue-600 to-teal-600 mb-4">
                  Computer Science Department
                </Badge>
                <Button className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 rounded-lg bg-gradient-to-r from-blue-50 to-teal-50">
                <p className="text-sm text-gray-600 mb-1">Courses Teaching</p>
                <p className="text-2xl text-gray-800">6</p>
              </div>
              <div className="p-3 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50">
                <p className="text-sm text-gray-600 mb-1">Total Students</p>
                <p className="text-2xl text-gray-800">245</p>
              </div>
              <div className="p-3 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50">
                <p className="text-sm text-gray-600 mb-1">Experience</p>
                <p className="text-2xl text-gray-800">12 Years</p>
              </div>
              <div className="p-3 rounded-lg bg-gradient-to-r from-orange-50 to-yellow-50">
                <p className="text-sm text-gray-600 mb-1">Publications</p>
                <p className="text-2xl text-gray-800">28</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Profile Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  <User className="w-5 h-5 text-blue-600" />
                  <span>Personal Information</span>
                </span>
                <Button variant="outline" size="sm">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" defaultValue="Robert" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" defaultValue="Smith" className="mt-2" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative mt-2">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input id="email" defaultValue="robert.smith@college.edu" className="pl-10" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <div className="relative mt-2">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input id="phone" defaultValue="+1 (555) 123-4567" className="pl-10" />
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="address">Address</Label>
                <div className="relative mt-2">
                  <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <Textarea id="address" defaultValue="123 Faculty Street, University Campus, City, State - 12345" className="pl-10 resize-none" rows={3} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="dob">Date of Birth</Label>
                  <div className="relative mt-2">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input id="dob" type="date" defaultValue="1985-06-15" className="pl-10" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="employeeId">Employee ID</Label>
                  <Input id="employeeId" defaultValue="FAC2012045" className="mt-2" disabled />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Professional Information */}
          <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Briefcase className="w-5 h-5 text-teal-600" />
                <span>Professional Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="designation">Designation</Label>
                  <Input id="designation" defaultValue="Associate Professor" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="department">Department</Label>
                  <Input id="department" defaultValue="Computer Science" className="mt-2" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="joiningDate">Joining Date</Label>
                  <Input id="joiningDate" type="date" defaultValue="2012-08-15" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="experience">Total Experience</Label>
                  <Input id="experience" defaultValue="12 Years" className="mt-2" disabled />
                </div>
              </div>

              <div>
                <Label htmlFor="specialization">Specialization</Label>
                <Input id="specialization" defaultValue="Data Structures, Algorithms, Machine Learning" className="mt-2" />
              </div>

              <div>
                <Label htmlFor="bio">Bio</Label>
                <Textarea 
                  id="bio" 
                  defaultValue="Dr. Robert Smith is an Associate Professor in the Computer Science Department with over 12 years of teaching experience. His research interests include Data Structures, Algorithms, and Machine Learning. He has published 28 research papers in reputed journals and conferences."
                  className="mt-2 resize-none" 
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          {/* Academic Qualifications */}
          <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  <GraduationCap className="w-5 h-5 text-purple-600" />
                  <span>Academic Qualifications</span>
                </span>
                <Button variant="outline" size="sm">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-gradient-to-r from-blue-50 to-teal-50">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="text-sm font-medium text-gray-800">Ph.D. in Computer Science</h4>
                      <p className="text-xs text-gray-600 mt-1">Stanford University</p>
                    </div>
                    <Badge variant="outline">2008 - 2012</Badge>
                  </div>
                  <p className="text-xs text-gray-600">Thesis: Advanced Machine Learning Algorithms for Data Analysis</p>
                </div>

                <div className="p-4 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="text-sm font-medium text-gray-800">M.Tech in Computer Science</h4>
                      <p className="text-xs text-gray-600 mt-1">MIT</p>
                    </div>
                    <Badge variant="outline">2006 - 2008</Badge>
                  </div>
                  <p className="text-xs text-gray-600">CGPA: 9.2/10</p>
                </div>

                <div className="p-4 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="text-sm font-medium text-gray-800">B.Tech in Computer Science</h4>
                      <p className="text-xs text-gray-600 mt-1">IIT Delhi</p>
                    </div>
                    <Badge variant="outline">2002 - 2006</Badge>
                  </div>
                  <p className="text-xs text-gray-600">CGPA: 8.8/10</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end space-x-2">
            <Button variant="outline">Cancel</Button>
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700">
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
