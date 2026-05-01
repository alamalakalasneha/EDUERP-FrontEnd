import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Calendar, Clock, MapPin, Users, Download, Edit } from "lucide-react";

const timetable = [
  {
    day: "Monday",
    classes: [
      { time: "9:00 AM - 10:30 AM", course: "CS301", name: "Data Structures & Algorithms", room: "Lab 301", type: "Lab", students: 45 },
      { time: "11:00 AM - 12:00 PM", course: "CS302", name: "Database Management Systems", room: "Room 205", type: "Lecture", students: 42 },
      { time: "2:00 PM - 3:00 PM", course: "CS303", name: "Operating Systems", room: "Room 210", type: "Lecture", students: 38 },
    ]
  },
  {
    day: "Tuesday",
    classes: [
      { time: "10:00 AM - 11:30 AM", course: "CS304", name: "Computer Networks", room: "Lab 302", type: "Lab", students: 40 },
      { time: "12:00 PM - 1:00 PM", course: "CS305", name: "Software Engineering", room: "Room 208", type: "Lecture", students: 44 },
      { time: "3:00 PM - 4:30 PM", course: "CS306", name: "Web Technologies", room: "Lab 303", type: "Lab", students: 36 },
    ]
  },
  {
    day: "Wednesday",
    classes: [
      { time: "9:00 AM - 10:00 AM", course: "CS301", name: "Data Structures & Algorithms", room: "Room 205", type: "Lecture", students: 45 },
      { time: "11:00 AM - 12:30 PM", course: "CS302", name: "Database Management Systems", room: "Lab 301", type: "Lab", students: 42 },
      { time: "2:00 PM - 3:30 PM", course: "CS303", name: "Operating Systems", room: "Lab 302", type: "Lab", students: 38 },
    ]
  },
  {
    day: "Thursday",
    classes: [
      { time: "10:00 AM - 11:00 AM", course: "CS304", name: "Computer Networks", room: "Room 210", type: "Lecture", students: 40 },
      { time: "12:00 PM - 1:00 PM", course: "CS305", name: "Software Engineering", room: "Room 208", type: "Lecture", students: 44 },
      { time: "3:00 PM - 4:00 PM", course: "CS306", name: "Web Technologies", room: "Room 212", type: "Lecture", students: 36 },
    ]
  },
  {
    day: "Friday",
    classes: [
      { time: "9:00 AM - 10:30 AM", course: "CS301", name: "Data Structures & Algorithms", room: "Lab 301", type: "Lab", students: 45 },
      { time: "11:00 AM - 12:30 PM", course: "CS304", name: "Computer Networks", room: "Lab 302", type: "Lab", students: 40 },
      { time: "2:00 PM - 3:30 PM", course: "CS306", name: "Web Technologies", room: "Lab 303", type: "Lab", students: 36 },
    ]
  },
];

export function TimetablePage() {
  const totalClasses = timetable.reduce((sum, day) => sum + day.classes.length, 0);
  const labClasses = timetable.reduce((sum, day) => 
    sum + day.classes.filter(c => c.type === "Lab").length, 0
  );
  const lectureClasses = totalClasses - labClasses;

  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl text-gray-800 mb-2">My Timetable</h2>
        <p className="text-gray-600">Weekly class schedule</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Classes</p>
                <p className="text-3xl text-gray-800">{totalClasses}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Lab Sessions</p>
                <p className="text-3xl text-gray-800">{labClasses}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-teal-50 flex items-center justify-center">
                <Clock className="w-6 h-6 text-teal-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Lectures</p>
                <p className="text-3xl text-gray-800">{lectureClasses}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-purple-50 flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-6 flex items-center justify-center">
            <Button className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700">
              <Download className="w-4 h-4 mr-2" />
              Export Schedule
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Timetable */}
      <div className="space-y-6">
        {timetable.map((day, index) => (
          <Card key={index} className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  <span>{day.day}</span>
                  <Badge variant="outline">{day.classes.length} Classes</Badge>
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                {day.classes.map((cls, idx) => (
                  <div 
                    key={idx} 
                    className="p-4 rounded-lg bg-gradient-to-r from-blue-50 to-teal-50 border border-blue-100 hover:border-blue-300 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <Badge variant="outline" className="text-xs">{cls.course}</Badge>
                          <Badge 
                            variant={cls.type === "Lab" ? "secondary" : "default"}
                            className="text-xs"
                          >
                            {cls.type}
                          </Badge>
                        </div>
                        <h4 className="text-sm text-gray-800 mb-2">{cls.name}</h4>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs text-gray-600">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-3 h-3" />
                        <span>{cls.time}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-3 h-3" />
                        <span>{cls.room}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="w-3 h-3" />
                        <span>{cls.students} Students</span>
                      </div>
                    </div>

                    <div className="mt-3 pt-3 border-t border-blue-200">
                      <Button variant="ghost" size="sm" className="w-full text-xs">
                        <Edit className="w-3 h-3 mr-2" />
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
