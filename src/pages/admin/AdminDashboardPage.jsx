import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Progress } from "../../components/ui/progress";
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  TrendingUp,
  DollarSign,
  UserCheck,
  AlertCircle,
  Calendar
} from "lucide-react";

const stats = [
  { label: "Total Students", value: "2,845", icon: Users, color: "text-blue-600", bgColor: "bg-blue-50" },
  { label: "Total Faculty", value: "186", icon: GraduationCap, color: "text-purple-600", bgColor: "bg-purple-50" },
  { label: "Active Courses", value: "124", icon: BookOpen, color: "text-green-600", bgColor: "bg-green-50" },
  { label: "Revenue This Month", value: "₹45L", icon: DollarSign, color: "text-teal-600", bgColor: "bg-teal-50" },
];

const departmentStats = [
  { department: "Computer Science", students: 680, faculty: 42, attendance: 88 },
  { department: "Electronics", students: 520, faculty: 35, attendance: 85 },
  { department: "Mechanical", students: 580, faculty: 38, attendance: 82 },
  { department: "Civil", students: 450, faculty: 32, attendance: 86 },
  { department: "Electrical", students: 615, faculty: 39, attendance: 84 },
];

const recentActivities = [
  { id: 1, activity: "New student admission", user: "John Doe - CS Dept", time: "10 mins ago", type: "admission" },
  { id: 2, activity: "Fee payment received", user: "Jane Smith - ME Dept", time: "25 mins ago", type: "payment" },
  { id: 3, activity: "Faculty leave approved", user: "Dr. Robert Brown", time: "1 hour ago", type: "leave" },
  { id: 4, activity: "Exam schedule published", user: "Exam Cell", time: "2 hours ago", type: "exam" },
];

const pendingApprovals = [
  { id: 1, title: "Leave Request - Dr. Williams", type: "Leave", priority: "medium" },
  { id: 2, title: "Course Addition - AI & ML", type: "Course", priority: "high" },
  { id: 3, title: "Budget Approval - Sports", type: "Budget", priority: "low" },
];

export function AdminDashboardPage() {
  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Admin Dashboard</h2>
        <p className="text-gray-600">Overview of college operations and analytics</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {stats.map((stat, index) => (
          <Card key={index} className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Department Statistics */}
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-indigo-600" />
              <span>Department Statistics</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {departmentStats.map((dept, index) => (
                <div key={index} className="p-4 rounded-lg bg-gradient-to-r from-indigo-50 to-teal-50">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-800">{dept.department}</h4>
                    <Badge variant="secondary" className="bg-indigo-100 text-indigo-800">
                      {dept.attendance}% Attendance
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-6 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{dept.students} Students</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <GraduationCap className="w-4 h-4" />
                      <span>{dept.faculty} Faculty</span>
                    </div>
                  </div>
                  <div className="mt-2">
                    <Progress value={dept.attendance} className="h-2" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Approvals */}
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center space-x-2">
              <AlertCircle className="w-5 h-5 text-orange-600" />
              <span>Pending Approvals</span>
              <Badge variant="destructive" className="ml-auto">{pendingApprovals.length}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pendingApprovals.map((item) => (
                <div key={item.id} className="p-4 rounded-lg bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="text-sm font-bold text-gray-800 mb-1">{item.title}</h4>
                      <Badge variant="outline" className="text-xs">{item.type}</Badge>
                    </div>
                    <Badge 
                      variant={item.priority === "high" ? "destructive" : item.priority === "medium" ? "secondary" : "outline"}
                      className="text-xs uppercase"
                    >
                      {item.priority}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities */}
      <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-lg flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-teal-600" />
            <span>Recent Activities</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-100 hover:bg-gray-100 transition-colors">
                <div className="flex items-center space-x-3">
                  <UserCheck className="w-5 h-5 text-indigo-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-800">{activity.activity}</p>
                    <p className="text-xs text-gray-600">{activity.user}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-400 font-medium">{activity.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
