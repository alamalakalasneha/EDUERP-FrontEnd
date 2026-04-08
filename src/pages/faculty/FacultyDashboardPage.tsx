import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Progress } from "../../components/ui/progress";
import { 
  BookOpen, 
  Users, 
  ClipboardCheck, 
  Calendar,
  Clock,
  TrendingUp,
  AlertCircle,
  CheckCircle
} from "lucide-react";

const stats = [
  { label: "My Courses", value: "6", icon: BookOpen, color: "text-blue-600", bgColor: "bg-blue-50" },
  { label: "Total Students", value: "245", icon: Users, color: "text-teal-600", bgColor: "bg-teal-50" },
  { label: "Pending Assignments", value: "12", icon: ClipboardCheck, color: "text-orange-600", bgColor: "bg-orange-50" },
  { label: "Classes This Week", value: "18", icon: Calendar, color: "text-purple-600", bgColor: "bg-purple-50" },
];

const myCourses = [
  { id: 1, name: "Data Structures & Algorithms", code: "CS301", students: 45, attendance: 85, assignmentsPending: 3 },
  { id: 2, name: "Database Management Systems", code: "CS302", students: 42, attendance: 88, assignmentsPending: 2 },
  { id: 3, name: "Operating Systems", code: "CS303", students: 38, attendance: 82, assignmentsPending: 1 },
  { id: 4, name: "Computer Networks", code: "CS304", students: 40, attendance: 86, assignmentsPending: 4 },
  { id: 5, name: "Software Engineering", code: "CS305", students: 44, attendance: 84, assignmentsPending: 2 },
  { id: 6, name: "Web Technologies", code: "CS306", students: 36, attendance: 90, assignmentsPending: 0 },
];

const upcomingClasses = [
  { id: 1, course: "Data Structures & Algorithms", time: "9:00 AM - 10:30 AM", room: "Lab 301", type: "Lab" },
  { id: 2, course: "Database Management Systems", time: "11:00 AM - 12:00 PM", room: "Room 205", type: "Lecture" },
  { id: 3, course: "Operating Systems", time: "2:00 PM - 3:30 PM", room: "Lab 302", type: "Lab" },
  { id: 4, course: "Computer Networks", time: "4:00 PM - 5:00 PM", room: "Room 210", type: "Lecture" },
];

const recentActivities = [
  { id: 1, activity: "Marked attendance for CS301", time: "2 hours ago", type: "attendance" },
  { id: 2, activity: "Graded assignments for CS302", time: "5 hours ago", type: "grading" },
  { id: 3, activity: "Posted new assignment for CS304", time: "1 day ago", type: "assignment" },
  { id: 4, activity: "Updated course materials for CS305", time: "2 days ago", type: "materials" },
];

export function FacultyDashboardPage() {
  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl text-gray-800 mb-2">Welcome back, Dr. Smith!</h2>
        <p className="text-gray-600">Here's an overview of your teaching activities</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {stats.map((stat, index) => (
          <Card key={index} className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-3xl text-gray-800">{stat.value}</p>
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
        {/* My Courses */}
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              <span>My Courses</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {myCourses.map((course) => (
                <div key={course.id} className="p-4 rounded-lg bg-gradient-to-r from-blue-50 to-teal-50">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h4 className="text-gray-800 mb-1">{course.name}</h4>
                      <div className="flex items-center space-x-3">
                        <Badge variant="outline" className="text-xs">{course.code}</Badge>
                        <span className="text-sm text-gray-600">{course.students} Students</span>
                      </div>
                    </div>
                    {course.assignmentsPending > 0 && (
                      <Badge variant="destructive" className="text-xs">
                        {course.assignmentsPending} Pending
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-600 mt-2">
                    <span>Attendance: {course.attendance}%</span>
                    <Progress value={course.attendance} className="w-24 h-2" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Classes */}
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center space-x-2">
              <Clock className="w-5 h-5 text-purple-600" />
              <span>Today's Schedule</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingClasses.map((cls) => (
                <div key={cls.id} className="p-4 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-100">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="text-sm text-gray-800 mb-1">{cls.course}</h4>
                      <div className="flex items-center space-x-2 text-xs text-gray-600">
                        <Clock className="w-3 h-3" />
                        <span>{cls.time}</span>
                      </div>
                    </div>
                    <Badge 
                      variant={cls.type === "Lab" ? "secondary" : "outline"}
                      className="text-xs"
                    >
                      {cls.type}
                    </Badge>
                  </div>
                  <div className="text-xs text-gray-600 mt-2">
                    📍 {cls.room}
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
            <TrendingUp className="w-5 h-5 text-teal-600" />
            <span>Recent Activities</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="text-sm text-gray-800">{activity.activity}</p>
                    <p className="text-xs text-gray-600">{activity.time}</p>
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
