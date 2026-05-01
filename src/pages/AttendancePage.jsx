
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { Calendar, CheckCircle, XCircle, Clock } from "lucide-react";

const attendanceData = [
  { subject: "Computer Science", attended: 28, total: 32, percentage: 87.5 },
  { subject: "Mathematics", attended: 25, total: 30, percentage: 83.3 },
  { subject: "Physics", attended: 30, total: 32, percentage: 93.8 },
  { subject: "Electronics", attended: 26, total: 30, percentage: 86.7 },
  { subject: "Digital Logic", attended: 28, total: 34, percentage: 82.4 },
];

const recentAttendance = [
  { date: "2024-08-26", subject: "Computer Science", status: "present" },
  { date: "2024-08-26", subject: "Mathematics", status: "present" },
  { date: "2024-08-25", subject: "Physics", status: "present" },
  { date: "2024-08-25", subject: "Electronics", status: "absent" },
  { date: "2024-08-24", subject: "Digital Logic", status: "present" },
];

export function AttendancePage() {
  const overallAttendance = attendanceData.reduce((acc, curr) => acc + curr.percentage, 0) / attendanceData.length;

  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Attendance</h2>
        <p className="text-gray-600">Track your attendance across all subjects</p>
      </div>

      {/* Overall Summary */}
      <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm mb-6">
        <CardHeader>
          <CardTitle className="text-lg font-semibold flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-indigo-600" />
            <span>Overall Attendance</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <span className="text-4xl font-bold text-gray-800">{overallAttendance.toFixed(1)}%</span>
            <Badge 
              variant="secondary" 
              className={`px-3 py-1 ${
                overallAttendance >= 85 
                  ? "bg-green-100 text-green-800 hover:bg-green-100" 
                  : "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
              }`}
            >
              {overallAttendance >= 85 ? "Good Standing" : "Needs Improvement"}
            </Badge>
          </div>
          <Progress value={overallAttendance} className="h-3 bg-gray-100" />
        </CardContent>
      </Card>

      {/* Subject-wise Attendance */}
      <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm mb-6">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-800">Subject-wise Attendance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {attendanceData.map((item, index) => (
              <div key={index} className="p-4 rounded-lg bg-gray-50 border border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-800">{item.subject}</h4>
                  <Badge 
                    variant="secondary" 
                    className={`font-bold ${
                      item.percentage >= 85 
                        ? "bg-green-100 text-green-800 hover:bg-green-100" 
                        : "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                    }`}
                  >
                    {item.percentage.toFixed(1)}%
                  </Badge>
                </div>
                <div className="mb-3">
                  <Progress value={item.percentage} className="h-2 bg-white" />
                </div>
                <div className="flex justify-between text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <span>Attended: <b className="text-gray-700">{item.attended}</b></span>
                  <span>Total: <b className="text-gray-700">{item.total}</b></span>
                  <span>Absent: <b className="text-red-500">{item.total - item.attended}</b></span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Attendance */}
      <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-lg font-semibold flex items-center space-x-2">
            <Clock className="w-5 h-5 text-teal-600" />
            <span>Recent Attendance</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentAttendance.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-50 hover:bg-indigo-50/30 transition-colors">
                <div className="flex items-center space-x-3">
                  {item.status === "present" ? (
                    <div className="p-1.5 bg-green-100 rounded-full">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    </div>
                  ) : (
                    <div className="p-1.5 bg-red-100 rounded-full">
                      <XCircle className="w-4 h-4 text-red-600" />
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-bold text-gray-800">{item.subject}</p>
                    <p className="text-xs text-gray-500 font-medium">{item.date}</p>
                  </div>
                </div>
                <Badge 
                  variant={item.status === "present" ? "secondary" : "destructive"}
                  className={`uppercase text-[10px] px-2 ${
                    item.status === "present" ? "bg-green-100 text-green-800 hover:bg-green-100" : ""
                  }`}
                >
                  {item.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}