import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Separator } from "../components/ui/separator";
import { User, Mail, Phone, MapPin, Calendar, GraduationCap, Edit } from "lucide-react";

export function ProfilePage() {
  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl text-gray-800 mb-2">My Profile</h2>
        <p className="text-gray-600">View and manage your personal information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm lg:col-span-1">
          <CardContent className="p-6">
            <div className="flex flex-col items-center space-y-4">
              <Avatar className="w-32 h-32">
                <AvatarImage src="/api/placeholder/128/128" />
                <AvatarFallback className="text-2xl">JS</AvatarFallback>
              </Avatar>
              <Button variant="outline" size="sm">
                <Edit className="w-4 h-4 mr-2" />
                Change Photo
              </Button>
              <div className="text-center w-full">
                <h3 className="text-xl text-gray-800 mb-1">John Smith</h3>
                <p className="text-sm text-gray-600">Student ID: 2021CS101</p>
                <p className="text-sm text-gray-600">Computer Science</p>
              </div>
              <Separator />
              <div className="w-full space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">CGPA</span>
                  <span className="text-gray-800">8.5</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Semester</span>
                  <span className="text-gray-800">5th</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Year</span>
                  <span className="text-gray-800">3rd Year</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Batch</span>
                  <span className="text-gray-800">2021-2025</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <User className="w-5 h-5 text-indigo-600" />
                <span>Personal Information</span>
              </div>
              <Button variant="outline" size="sm">
                <Edit className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm text-gray-700 mb-2 block">Full Name</label>
                <Input value="John Smith" readOnly />
              </div>
              <div>
                <label className="text-sm text-gray-700 mb-2 block">Student ID</label>
                <Input value="2021CS101" readOnly />
              </div>
              <div>
                <label className="text-sm text-gray-700 mb-2 block flex items-center space-x-1">
                  <Mail className="w-4 h-4" />
                  <span>Email</span>
                </label>
                <Input value="john.smith@college.edu" readOnly />
              </div>
              <div>
                <label className="text-sm text-gray-700 mb-2 block flex items-center space-x-1">
                  <Phone className="w-4 h-4" />
                  <span>Phone</span>
                </label>
                <Input value="+1 234 567 8900" readOnly />
              </div>
              <div>
                <label className="text-sm text-gray-700 mb-2 block flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>Date of Birth</span>
                </label>
                <Input value="January 15, 2003" readOnly />
              </div>
              <div>
                <label className="text-sm text-gray-700 mb-2 block">Gender</label>
                <Input value="Male" readOnly />
              </div>
              <div className="md:col-span-2">
                <label className="text-sm text-gray-700 mb-2 block flex items-center space-x-1">
                  <MapPin className="w-4 h-4" />
                  <span>Address</span>
                </label>
                <Input value="123 Main Street, Springfield, State 12345" readOnly />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Academic Information */}
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm lg:col-span-3">
          <CardHeader>
            <CardTitle className="text-lg flex items-center space-x-2">
              <GraduationCap className="w-5 h-5 text-teal-600" />
              <span>Academic Information</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="text-sm text-gray-700 mb-2 block">Department</label>
                <Input value="Computer Science & Engineering" readOnly />
              </div>
              <div>
                <label className="text-sm text-gray-700 mb-2 block">Program</label>
                <Input value="Bachelor of Technology" readOnly />
              </div>
              <div>
                <label className="text-sm text-gray-700 mb-2 block">Admission Year</label>
                <Input value="2021" readOnly />
              </div>
              <div>
                <label className="text-sm text-gray-700 mb-2 block">Current Semester</label>
                <Input value="5th Semester" readOnly />
              </div>
              <div>
                <label className="text-sm text-gray-700 mb-2 block">Roll Number</label>
                <Input value="21CS101" readOnly />
              </div>
              <div>
                <label className="text-sm text-gray-700 mb-2 block">Section</label>
                <Input value="A" readOnly />
              </div>
              <div>
                <label className="text-sm text-gray-700 mb-2 block">Cumulative GPA</label>
                <Input value="8.5" readOnly />
              </div>
              <div>
                <label className="text-sm text-gray-700 mb-2 block">Credits Completed</label>
                <Input value="120 / 160" readOnly />
              </div>
              <div>
                <label className="text-sm text-gray-700 mb-2 block">Expected Graduation</label>
                <Input value="May 2025" readOnly />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Guardian Information */}
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm lg:col-span-3">
          <CardHeader>
            <CardTitle className="text-lg flex items-center space-x-2">
              <User className="w-5 h-5 text-indigo-600" />
              <span>Guardian Information</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm text-gray-700 mb-2 block">Guardian Name</label>
                <Input value="Robert Smith" readOnly />
              </div>
              <div>
                <label className="text-sm text-gray-700 mb-2 block">Relationship</label>
                <Input value="Father" readOnly />
              </div>
              <div>
                <label className="text-sm text-gray-700 mb-2 block flex items-center space-x-1">
                  <Phone className="w-4 h-4" />
                  <span>Contact Number</span>
                </label>
                <Input value="+1 234 567 8901" readOnly />
              </div>
              <div>
                <label className="text-sm text-gray-700 mb-2 block flex items-center space-x-1">
                  <Mail className="w-4 h-4" />
                  <span>Email</span>
                </label>
                <Input value="robert.smith@email.com" readOnly />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
