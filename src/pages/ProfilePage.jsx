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
        <h2 className="text-2xl font-bold text-gray-800 mb-2">My Profile</h2>
        <p className="text-gray-600 font-medium">View and manage your personal information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm lg:col-span-1 h-fit">
          <CardContent className="p-6">
            <div className="flex flex-col items-center space-y-4">
              <div className="relative group">
                <Avatar className="w-32 h-32 border-4 border-white shadow-lg">
                  <AvatarImage src="/api/placeholder/128/128" alt="Profile" />
                  <AvatarFallback className="text-2xl bg-gradient-to-br from-indigo-500 to-teal-500 text-white font-bold">
                    JS
                  </AvatarFallback>
                </Avatar>
              </div>
              
              <Button variant="outline" size="sm" className="rounded-full font-bold text-xs uppercase tracking-wider">
                <Edit className="w-3 h-3 mr-2" />
                Change Photo
              </Button>

              <div className="text-center w-full">
                <h3 className="text-xl font-bold text-gray-800 mb-1">John Smith</h3>
                <p className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-1">2021CS101</p>
                <p className="text-sm font-medium text-gray-500 italic">Computer Science & Engineering</p>
              </div>

              <Separator className="bg-indigo-50" />

              <div className="w-full space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-tighter">CGPA</span>
                  <span className="text-sm font-bold text-gray-800 bg-green-50 px-2 py-1 rounded">8.5</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Current Semester</span>
                  <span className="text-sm font-bold text-gray-800">5th</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Academic Year</span>
                  <span className="text-sm font-bold text-gray-800">3rd Year</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Batch</span>
                  <span className="text-sm font-bold text-gray-800">2021 - 2025</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-bold flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <User className="w-5 h-5 text-indigo-600" />
                  <span>Personal Information</span>
                </div>
                <Button variant="ghost" size="sm" className="text-indigo-600 font-bold hover:bg-indigo-50">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Full Name</label>
                  <Input value="John Smith" readOnly className="bg-gray-50/50 border-gray-100 font-medium" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">University ID</label>
                  <Input value="2021CS101" readOnly className="bg-gray-50/50 border-gray-100 font-medium" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1 flex items-center gap-1">
                    <Mail className="w-3 h-3" /> Email Address
                  </label>
                  <Input value="john.smith@college.edu" readOnly className="bg-gray-50/50 border-gray-100 font-medium" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1 flex items-center gap-1">
                    <Phone className="w-3 h-3" /> Contact Phone
                  </label>
                  <Input value="+1 234 567 8900" readOnly className="bg-gray-50/50 border-gray-100 font-medium" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1 flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> Date of Birth
                  </label>
                  <Input value="January 15, 2003" readOnly className="bg-gray-50/50 border-gray-100 font-medium" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Gender</label>
                  <Input value="Male" readOnly className="bg-gray-50/50 border-gray-100 font-medium" />
                </div>
                <div className="md:col-span-2 space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> Permanent Address
                  </label>
                  <Input value="123 Main Street, Springfield, State 12345" readOnly className="bg-gray-50/50 border-gray-100 font-medium" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Academic Information */}
          <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-bold flex items-center space-x-2">
                <GraduationCap className="w-5 h-5 text-teal-600" />
                <span>Academic Record</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Department</p>
                  <p className="text-sm font-bold text-gray-700 leading-tight">Computer Science & Engineering</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Program</p>
                  <p className="text-sm font-bold text-gray-700 leading-tight">Bachelor of Technology</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Admission Year</p>
                  <p className="text-sm font-bold text-gray-700 leading-tight">2021</p>
                </div>
                <Separator className="md:col-span-3 bg-gray-100" />
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Roll Number</p>
                  <p className="text-sm font-bold text-gray-700 leading-tight">21CS101</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Section</p>
                  <p className="text-sm font-bold text-gray-700 leading-tight">A</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Completed Credits</p>
                  <p className="text-sm font-bold text-teal-600 leading-tight">120 / 160</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Guardian Information */}
          <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-bold flex items-center space-x-2">
                <User className="w-5 h-5 text-indigo-600" />
                <span>Guardian Details</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Guardian Name</label>
                  <Input value="Robert Smith" readOnly className="bg-gray-50/50 border-gray-100 font-medium" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Relationship</label>
                  <Input value="Father" readOnly className="bg-gray-50/50 border-gray-100 font-medium" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1 flex items-center gap-1">
                    <Phone className="w-3 h-3" /> Contact No.
                  </label>
                  <Input value="+1 234 567 8901" readOnly className="bg-gray-50/50 border-gray-100 font-medium" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1 flex items-center gap-1">
                    <Mail className="w-3 h-3" /> Email
                  </label>
                  <Input value="robert.smith@email.com" readOnly className="bg-gray-50/50 border-gray-100 font-medium" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}