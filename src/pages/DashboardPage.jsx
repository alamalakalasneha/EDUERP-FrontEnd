import { useNavigate } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { 
  Calendar, 
  FileText, 
  DollarSign,
  TrendingUp,
  MessageSquare,
  AlertCircle,
  Eye,
  Upload
} from "lucide-react";

const mockAssignments = [
  { id: 1, title: "Data Structures Project", subject: "Computer Science", dueDate: "2024-08-28", status: "pending" },
  { id: 2, title: "Linear Algebra Quiz", subject: "Mathematics", dueDate: "2024-08-30", status: "submitted" },
  { id: 3, title: "Digital Logic Report", subject: "Electronics", dueDate: "2024-09-02", status: "pending" },
];

const mockMarks = [
  { subject: "Computer Science", marks: 85, total: 100, grade: "A" },
  { subject: "Mathematics", marks: 78, total: 100, grade: "B+" },
  { subject: "Physics", marks: 92, total: 100, grade: "A+" },
  { subject: "Electronics", marks: 80, total: 100, grade: "A-" },
];

const mockNotices = [
  { id: 1, title: "Semester Exam Schedule Released", date: "2024-08-25", type: "important" },
  { id: 2, title: "Library Timings Extended", date: "2024-08-24", type: "general" },
];

export function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="flex-1 p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Attendance Card */}
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-bold text-gray-800">Attendance Summary</CardTitle>
            <Calendar className="w-5 h-5 text-indigo-600" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-gray-800">85.6%</span>
                <Badge variant="secondary" className="bg-green-100 text-green-800 hover:bg-green-100 px-3">Good</Badge>
              </div>
              <Progress value={85.6} className="h-2 bg-gray-100" />
              <div className="flex justify-between text-sm font-medium text-gray-500">
                <span>Classes Attended: 137</span>
                <span>Total Classes: 160</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Fees Card */}
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-bold text-gray-800">Fee Status</CardTitle>
            <DollarSign className="w-5 h-5 text-teal-600" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-gray-800">₹15,000</span>
                <Badge variant="destructive" className="uppercase text-[10px] font-bold">Pending</Badge>
              </div>
              <div className="text-sm text-gray-600 font-medium">
                <p>Semester 5 Fees</p>
                <p className="text-xs text-gray-400">Due Date: September 15, 2024</p>
              </div>
              <Button className="w-full bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-700 hover:to-teal-700 text-white shadow-sm font-semibold">
                Pay Now
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Assignments Card */}
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center space-x-2">
              <FileText className="w-5 h-5 text-indigo-600" />
              <span>Upcoming Assignments</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockAssignments.slice(0, 3).map((assignment) => (
                <div key={assignment.id} className="p-4 rounded-xl bg-gray-50 border border-gray-100 space-y-3 transition-colors hover:bg-gray-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-gray-800">{assignment.title}</p>
                      <p className="text-xs font-medium text-gray-500">{assignment.subject}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter mb-1">{assignment.dueDate}</p>
                      <Badge variant={assignment.status === "pending" ? "destructive" : "secondary"} className={`text-[10px] px-2 ${assignment.status === 'submitted' ? 'bg-green-100 text-green-700' : ''}`}>
                        {assignment.status}
                      </Badge>
                    </div>
                  </div>
                  {assignment.status === "pending" && (
                    <div className="flex items-center space-x-2 pt-1">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 text-xs h-8 border-gray-200"
                        onClick={() => navigate("/student/assignments")}
                      >
                        <Eye className="w-3.5 h-3.5 mr-1.5" />
                        Details
                      </Button>
                      <Button
                        size="sm"
                        className="flex-1 text-xs h-8 bg-gradient-to-r from-indigo-500 to-teal-500 hover:from-indigo-600 hover:to-teal-600 text-white"
                        onClick={() => navigate("/student/assignments")}
                      >
                        <Upload className="w-3.5 h-3.5 mr-1.5" />
                        Submit
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Latest Marks Card */}
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-teal-600" />
              <span>Latest Marks</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-5">
              {mockMarks.slice(0, 4).map((mark, index) => (
                <div key={index} className="flex items-center justify-between group">
                  <div className="flex-1">
                    <p className="text-sm font-bold text-gray-800 mb-1">{mark.subject}</p>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-indigo-600">{mark.marks}/{mark.total}</span>
                      <Badge variant="outline" className="text-[10px] font-bold border-indigo-100 text-indigo-600">{mark.grade}</Badge>
                    </div>
                  </div>
                  <div className="w-24">
                    <Progress value={(mark.marks / mark.total) * 100} className="h-1.5 bg-gray-100" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Notices Card */}
      <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm mt-6">
        <CardHeader>
          <CardTitle className="text-lg font-bold flex items-center space-x-2">
            <MessageSquare className="w-5 h-5 text-indigo-600" />
            <span>Latest Notices</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockNotices.map((notice) => (
              <div key={notice.id} className="flex items-start space-x-4 p-4 rounded-xl bg-gray-50 border border-gray-100 hover:bg-indigo-50/30 transition-colors">
                <div className={`p-2 rounded-full ${notice.type === 'important' ? 'bg-red-100' : 'bg-blue-100'}`}>
                  <AlertCircle className={`w-4 h-4 ${notice.type === 'important' ? 'text-red-600' : 'text-blue-600'}`} />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-gray-800">{notice.title}</h4>
                  <p className="text-xs font-medium text-gray-400 mt-1">{notice.date}</p>
                </div>
                <Badge variant={notice.type === 'important' ? 'destructive' : 'secondary'} className={`text-[10px] font-bold uppercase ${notice.type === 'general' ? 'bg-blue-50 text-blue-700 hover:bg-blue-50' : ''}`}>
                  {notice.type}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}