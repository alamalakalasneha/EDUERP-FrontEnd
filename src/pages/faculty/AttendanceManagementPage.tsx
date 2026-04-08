import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Checkbox } from "../../components/ui/checkbox";
import { Calendar } from "../../components/ui/calendar";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { 
  UserCheck, 
  Calendar as CalendarIcon,
  Save,
  Download,
  Users
} from "lucide-react";

const courses = [
  { id: 1, name: "Data Structures & Algorithms", code: "CS301" },
  { id: 2, name: "Database Management Systems", code: "CS302" },
  { id: 3, name: "Operating Systems", code: "CS303" },
];

const students = [
  { id: 1, name: "John Smith", rollNo: "2021CS101", attendance: 85, present: true },
  { id: 2, name: "Jane Doe", rollNo: "2021CS102", attendance: 90, present: true },
  { id: 3, name: "Mike Johnson", rollNo: "2021CS103", attendance: 78, present: false },
  { id: 4, name: "Sarah Williams", rollNo: "2021CS104", attendance: 92, present: true },
  { id: 5, name: "Robert Brown", rollNo: "2021CS105", attendance: 88, present: true },
  { id: 6, name: "Emily Davis", rollNo: "2021CS106", attendance: 82, present: true },
  { id: 7, name: "David Wilson", rollNo: "2021CS107", attendance: 75, present: false },
  { id: 8, name: "Lisa Anderson", rollNo: "2021CS108", attendance: 94, present: true },
];

export function AttendanceManagementPage() {
  const [selectedCourse, setSelectedCourse] = useState(courses[0].code);
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [studentAttendance, setStudentAttendance] = useState(students);

  const toggleAttendance = (studentId: number) => {
    setStudentAttendance(prev =>
      prev.map(student =>
        student.id === studentId ? { ...student, present: !student.present } : student
      )
    );
  };

  const markAllPresent = () => {
    setStudentAttendance(prev => prev.map(student => ({ ...student, present: true })));
  };

  const markAllAbsent = () => {
    setStudentAttendance(prev => prev.map(student => ({ ...student, present: false })));
  };

  const presentCount = studentAttendance.filter(s => s.present).length;
  const totalCount = studentAttendance.length;
  const attendancePercentage = Math.round((presentCount / totalCount) * 100);

  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl text-gray-800 mb-2">Attendance Management</h2>
        <p className="text-gray-600">Mark and manage student attendance</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel - Controls */}
        <div className="space-y-6">
          {/* Course Selection */}
          <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">Select Course</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm text-gray-600 mb-2 block">Course</label>
                <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((course) => (
                      <SelectItem key={course.id} value={course.code}>
                        {course.code} - {course.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Date Selection */}
              <div>
                <label className="text-sm text-gray-600 mb-2 block">Date</label>
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-md border"
                />
              </div>
            </CardContent>
          </Card>

          {/* Stats */}
          <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">Today's Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50">
                <p className="text-sm text-gray-600 mb-1">Present</p>
                <p className="text-3xl text-gray-800">{presentCount}</p>
              </div>
              <div className="p-4 rounded-lg bg-gradient-to-r from-red-50 to-pink-50">
                <p className="text-sm text-gray-600 mb-1">Absent</p>
                <p className="text-3xl text-gray-800">{totalCount - presentCount}</p>
              </div>
              <div className="p-4 rounded-lg bg-gradient-to-r from-blue-50 to-teal-50">
                <p className="text-sm text-gray-600 mb-1">Attendance Rate</p>
                <p className="text-3xl text-gray-800">{attendancePercentage}%</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Panel - Student List */}
        <div className="lg:col-span-2">
          <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center space-x-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  <span>Mark Attendance - {selectedCourse}</span>
                </CardTitle>
                <Badge className="bg-gradient-to-r from-blue-600 to-teal-600">
                  {date?.toLocaleDateString()}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              {/* Quick Actions */}
              <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={markAllPresent}
                  >
                    Mark All Present
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={markAllAbsent}
                  >
                    Mark All Absent
                  </Button>
                </div>
                <Button 
                  className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
                  size="sm"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Attendance
                </Button>
              </div>

              {/* Student List */}
              <div className="space-y-2">
                {studentAttendance.map((student) => (
                  <div 
                    key={student.id} 
                    className={`p-4 rounded-lg border-2 transition-all ${
                      student.present 
                        ? "bg-green-50 border-green-200" 
                        : "bg-red-50 border-red-200"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 flex-1">
                        <Checkbox
                          checked={student.present}
                          onCheckedChange={() => toggleAttendance(student.id)}
                          className="w-5 h-5"
                        />
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-1">
                            <h4 className="text-gray-800">{student.name}</h4>
                            <Badge variant="outline" className="text-xs">
                              {student.rollNo}
                            </Badge>
                          </div>
                          <div className="text-xs text-gray-600">
                            Overall Attendance: {student.attendance}%
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {student.present ? (
                          <Badge className="bg-green-600">Present</Badge>
                        ) : (
                          <Badge variant="destructive">Absent</Badge>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between mt-6 pt-4 border-t">
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
                </Button>
                <div className="flex items-center space-x-2">
                  <Button variant="outline">Cancel</Button>
                  <Button className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700">
                    <Save className="w-4 h-4 mr-2" />
                    Save & Submit
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
