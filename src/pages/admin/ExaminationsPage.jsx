import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Plus, Calendar, FileText, CheckCircle, Clock } from "lucide-react";

const examSchedules = [
  { id: 1, exam: "Mid Semester - Semester 5", date: "2024-09-15", status: "scheduled", subjects: 8, students: 680 },
  { id: 2, exam: "End Semester - Semester 4", date: "2024-10-20", status: "scheduled", subjects: 10, students: 720 },
  { id: 3, exam: "Mid Semester - Semester 3", date: "2024-09-18", status: "scheduled", subjects: 9, students: 650 },
];

const recentResults = [
  { id: 1, exam: "Mid Semester - Semester 4", date: "2024-08-15", status: "published", passPercentage: 85, subjects: 10 },
  { id: 2, exam: "End Semester - Semester 2", date: "2024-07-20", status: "published", passPercentage: 88, subjects: 8 },
  { id: 3, exam: "Mid Semester - Semester 6", date: "2024-08-10", status: "pending", passPercentage: 0, subjects: 12 },
];

const examHalls = [
  { id: 1, hall: "Main Hall A", capacity: 120, allocated: 110, exam: "CS - Mid Sem", date: "2024-09-15", time: "9:00 AM" },
  { id: 2, hall: "Main Hall B", capacity: 120, allocated: 115, exam: "EC - Mid Sem", date: "2024-09-15", time: "9:00 AM" },
  { id: 3, hall: "Auditorium", capacity: 200, allocated: 180, exam: "ME - Mid Sem", date: "2024-09-15", time: "2:00 PM" },
];

export function ExaminationsPage() {
  const publishedResults = recentResults.filter(r => r.status === "published");
  const avgPassRate = publishedResults.length > 0 
    ? Math.round(publishedResults.reduce((sum, r) => sum + r.passPercentage, 0) / publishedResults.length) 
    : 0;

  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Examinations</h2>
        <p className="text-gray-600">Manage exam schedules, halls, and results</p>
      </div>

      {/* Action Bar */}
      <div className="flex justify-end mb-6">
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" className="border-gray-200">
            <Calendar className="w-4 h-4 mr-2" />
            Schedule Exam
          </Button>
          <Button className="bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-700 hover:to-teal-700 text-white" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Result
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-gray-600">Scheduled Exams</p>
            <p className="text-2xl font-bold text-gray-800">{examSchedules.length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-gray-600">Exam Halls</p>
            <p className="text-2xl font-bold text-gray-800">{examHalls.length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-gray-600">Results Published</p>
            <p className="text-2xl font-bold text-green-600">{publishedResults.length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-gray-600">Avg Pass Rate</p>
            <p className="text-2xl font-bold text-indigo-600">{avgPassRate}%</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Upcoming Exams */}
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-indigo-600" />
              <span>Upcoming Exams</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {examSchedules.map((exam) => (
                <div key={exam.id} className="p-4 rounded-lg bg-gradient-to-r from-indigo-50 to-teal-50 border border-indigo-100/50">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-bold text-gray-800 mb-1">{exam.exam}</h4>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                        <span className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4 text-indigo-500" />
                          <span>{exam.date}</span>
                        </span>
                        <span className="font-medium">{exam.subjects} Subjects</span>
                        <span className="font-medium">{exam.students} Students</span>
                      </div>
                    </div>
                    <Badge variant="secondary" className="bg-blue-100 text-blue-800 uppercase text-[10px]">
                      {exam.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Results */}
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center space-x-2">
              <FileText className="w-5 h-5 text-teal-600" />
              <span>Recent Results</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentResults.map((result) => (
                <div key={result.id} className="p-4 rounded-lg bg-gray-50 border border-gray-100">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-bold text-gray-800 mb-1">{result.exam}</h4>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                        <span>{result.date}</span>
                        <span>{result.subjects} Subjects</span>
                        {result.status === "published" && (
                          <span className="text-green-600 font-bold">Pass: {result.passPercentage}%</span>
                        )}
                      </div>
                    </div>
                    <Badge 
                      variant={result.status === "published" ? "secondary" : "destructive"}
                      className={`uppercase text-[10px] ${result.status === "published" ? "bg-green-100 text-green-800" : ""}`}
                    >
                      {result.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Exam Hall Allocation */}
      <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-lg font-semibold flex items-center space-x-2">
            <CheckCircle className="w-5 h-5 text-indigo-600" />
            <span>Exam Hall Allocation</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {examHalls.map((hall) => (
              <div key={hall.id} className="p-4 rounded-lg bg-gray-50 border border-gray-100 hover:border-indigo-200 transition-colors">
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-gray-800">{hall.hall}</h4>
                    <Badge 
                      variant="secondary" 
                      className={`text-[10px] ${hall.allocated > hall.capacity * 0.9 ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}
                    >
                      {hall.allocated}/{hall.capacity} Seats
                    </Badge>
                  </div>
                  <p className="text-sm font-medium text-indigo-600">{hall.exam}</p>
                </div>
                
                <div className="space-y-2 pt-2 border-t border-gray-200/60">
                  <div className="flex items-center text-xs text-gray-500">
                    <Calendar className="w-3.5 h-3.5 mr-2" />
                    {hall.date}
                  </div>
                  <div className="flex items-center text-xs text-gray-500">
                    <Clock className="w-3.5 h-3.5 mr-2" />
                    {hall.time}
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