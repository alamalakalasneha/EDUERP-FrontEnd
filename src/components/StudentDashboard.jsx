import { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Separator } from "./ui/separator";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { 
  Search, 
  Bell, 
  User, 
  LayoutDashboard, 
  Calendar, 
  FileText, 
  GraduationCap, 
  CreditCard, 
  Clock, 
  MessageSquare,
  Send,
  ChevronDown,
  Filter,
  BookOpen
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/student" },
  { icon: Calendar, label: "Attendance", path: "/student/attendance" },
  { icon: FileText, label: "Assignments", path: "/student/assignments" },
  { icon: GraduationCap, label: "Marks", path: "/student/marks" },
  { icon: CreditCard, label: "Fees", path: "/student/fees" },
  { icon: Clock, label: "Timetable", path: "/student/timetable" },
  { icon: MessageSquare, label: "Notices", path: "/student/notices" },
  { icon: Send, label: "Messages", path: "/student/messages" },
  { icon: User, label: "Profile", path: "/student/profile" },
];

export function StudentDashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("Computer Science");
  const [selectedSemester, setSelectedSemester] = useState("5");
  const navigate = useNavigate();
  const location = useLocation();

  const getPageTitle = () => {
    const currentItem = sidebarItems.find(item => item.path === location.pathname);
    return currentItem ? currentItem.label : "Dashboard";
  };

  const handleLogout = () => {
    // Clear any stored data (if needed in the future)
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-teal-50 to-purple-50">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-screen w-64 bg-white/90 backdrop-blur-sm border-r border-indigo-100 shadow-sm z-30">
        {/* Logo */}
        <div className="flex items-center space-x-3 p-6 border-b border-indigo-100">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-teal-600 rounded-lg flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-800">College ERP</h1>
            <p className="text-xs text-gray-600">Student Portal</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {sidebarItems.map((item) => (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                location.pathname === item.path
                  ? "bg-gradient-to-r from-indigo-500 to-teal-500 text-white shadow-md"
                  : "text-gray-700 hover:bg-indigo-50"
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="ml-64">
        {/* Top Bar */}
        <header className="bg-white/90 backdrop-blur-sm border-b border-indigo-100 shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h2 className="text-xl font-semibold text-gray-800">{getPageTitle()}</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-80 bg-gray-50 border-gray-200 focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
              </Button>

              {/* Profile Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center space-x-2">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src="/api/placeholder/32/32" />
                      <AvatarFallback>JS</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">John Smith</span>
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate("/student/profile")}>Profile Settings</DropdownMenuItem>
                  <DropdownMenuItem>Change Password</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex">
          {/* Main Content Area - This is where routed pages will render */}
          <div className="flex-1 p-6">
            <Outlet />
          </div>

          {/* Right Column */}
          <div className="w-80 p-6 space-y-6 hidden xl:block">
            {/* Mini Profile Card */}
            <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex flex-col items-center space-y-4">
                  <Avatar className="w-20 h-20 border-2 border-indigo-100">
                    <AvatarImage src="/api/placeholder/80/80" />
                    <AvatarFallback>JS</AvatarFallback>
                  </Avatar>
                  <div className="text-center">
                    <h3 className="text-lg font-bold text-gray-800">John Smith</h3>
                    <p className="text-sm text-gray-600">Student ID: 2021CS101</p>
                    <p className="text-sm text-indigo-600 font-medium">Computer Science</p>
                  </div>
                  <Separator />
                  <div className="w-full space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">CGPA:</span>
                      <span className="text-gray-800 font-bold">8.5</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Semester:</span>
                      <span className="text-gray-800 font-bold">5th</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Year:</span>
                      <span className="text-gray-800 font-bold">3rd Year</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Filters Card */}
            <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg flex items-center space-x-2">
                  <Filter className="w-5 h-5 text-indigo-600" />
                  <span>Quick Filters</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Department</label>
                  <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Computer Science">Computer Science</SelectItem>
                      <SelectItem value="Electronics">Electronics</SelectItem>
                      <SelectItem value="Mechanical">Mechanical</SelectItem>
                      <SelectItem value="Civil">Civil</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Semester</label>
                  <Select value={selectedSemester} onValueChange={setSelectedSemester}>
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                        <SelectItem key={sem} value={sem.toString()}>
                          {sem}{sem === 1 ? 'st' : sem === 2 ? 'nd' : sem === 3 ? 'rd' : 'th'} Semester
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">
                  Apply Filters
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions Card */}
            <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start border-indigo-100 hover:bg-indigo-50" 
                  size="sm"
                  onClick={() => navigate("/student/timetable")}
                >
                  <BookOpen className="w-4 h-4 mr-2 text-indigo-600" />
                  View Timetable
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start border-indigo-100 hover:bg-indigo-50" 
                  size="sm"
                  onClick={() => navigate("/student/assignments")}
                >
                  <FileText className="w-4 h-4 mr-2 text-indigo-600" />
                  Submit Assignment
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start border-indigo-100 hover:bg-indigo-50" 
                  size="sm"
                  onClick={() => navigate("/student/messages")}
                >
                  <MessageSquare className="w-4 h-4 mr-2 text-indigo-600" />
                  Contact Faculty
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}