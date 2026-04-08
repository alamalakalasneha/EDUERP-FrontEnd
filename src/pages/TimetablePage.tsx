import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Clock, MapPin } from "lucide-react";

const timetable = [
  {
    day: "Monday",
    classes: [
      { time: "9:00 - 10:00", subject: "Computer Science", room: "Lab 301", faculty: "Dr. Smith" },
      { time: "10:00 - 11:00", subject: "Mathematics", room: "Room 205", faculty: "Prof. Johnson" },
      { time: "11:00 - 12:00", subject: "Physics", room: "Lab 102", faculty: "Dr. Williams" },
      { time: "12:00 - 1:00", subject: "Break", room: "-", faculty: "-" },
      { time: "1:00 - 2:00", subject: "Electronics", room: "Lab 201", faculty: "Prof. Brown" },
    ]
  },
  {
    day: "Tuesday",
    classes: [
      { time: "9:00 - 10:00", subject: "Mathematics", room: "Room 205", faculty: "Prof. Johnson" },
      { time: "10:00 - 11:00", subject: "Computer Science", room: "Lab 301", faculty: "Dr. Smith" },
      { time: "11:00 - 12:00", subject: "Digital Logic", room: "Lab 201", faculty: "Dr. Davis" },
      { time: "12:00 - 1:00", subject: "Break", room: "-", faculty: "-" },
      { time: "1:00 - 2:00", subject: "Physics", room: "Lab 102", faculty: "Dr. Williams" },
    ]
  },
  {
    day: "Wednesday",
    classes: [
      { time: "9:00 - 10:00", subject: "Electronics", room: "Lab 201", faculty: "Prof. Brown" },
      { time: "10:00 - 11:00", subject: "Computer Science", room: "Lab 301", faculty: "Dr. Smith" },
      { time: "11:00 - 12:00", subject: "Mathematics", room: "Room 205", faculty: "Prof. Johnson" },
      { time: "12:00 - 1:00", subject: "Break", room: "-", faculty: "-" },
      { time: "1:00 - 2:00", subject: "Physics Lab", room: "Lab 102", faculty: "Dr. Williams" },
    ]
  },
  {
    day: "Thursday",
    classes: [
      { time: "9:00 - 10:00", subject: "Digital Logic", room: "Lab 201", faculty: "Dr. Davis" },
      { time: "10:00 - 11:00", subject: "Mathematics", room: "Room 205", faculty: "Prof. Johnson" },
      { time: "11:00 - 12:00", subject: "Computer Science", room: "Lab 301", faculty: "Dr. Smith" },
      { time: "12:00 - 1:00", subject: "Break", room: "-", faculty: "-" },
      { time: "1:00 - 2:00", subject: "Electronics Lab", room: "Lab 201", faculty: "Prof. Brown" },
    ]
  },
  {
    day: "Friday",
    classes: [
      { time: "9:00 - 10:00", subject: "Physics", room: "Lab 102", faculty: "Dr. Williams" },
      { time: "10:00 - 11:00", subject: "Digital Logic", room: "Lab 201", faculty: "Dr. Davis" },
      { time: "11:00 - 12:00", subject: "Computer Science", room: "Lab 301", faculty: "Dr. Smith" },
      { time: "12:00 - 1:00", subject: "Break", room: "-", faculty: "-" },
      { time: "1:00 - 2:00", subject: "Mathematics", room: "Room 205", faculty: "Prof. Johnson" },
    ]
  },
];

const getCurrentDay = () => {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return days[new Date().getDay()];
};

export function TimetablePage() {
  const currentDay = getCurrentDay();

  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl text-gray-800 mb-2">Weekly Timetable</h2>
        <p className="text-gray-600">Your class schedule for the week</p>
      </div>

      {/* Current Day Highlight */}
      {timetable.find(t => t.day === currentDay) && (
        <Card className="shadow-md border-0 bg-gradient-to-r from-indigo-500 to-teal-500 text-white mb-6">
          <CardHeader>
            <CardTitle className="text-lg text-white">Today's Schedule - {currentDay}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {timetable.find(t => t.day === currentDay)?.classes.map((cls, index) => (
                <div key={index} className={`p-3 rounded-lg ${cls.subject === "Break" ? "bg-white/20" : "bg-white/90"}`}>
                  <div className="flex items-center justify-between">
                    <div className={cls.subject === "Break" ? "text-white" : "text-gray-800"}>
                      <div className="flex items-center space-x-2 mb-1">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm">{cls.time}</span>
                      </div>
                      {cls.subject !== "Break" && (
                        <>
                          <h4 className="font-medium">{cls.subject}</h4>
                          <div className="flex items-center space-x-4 mt-1 text-sm">
                            <span className="flex items-center space-x-1">
                              <MapPin className="w-3 h-3" />
                              <span>{cls.room}</span>
                            </span>
                            <span>{cls.faculty}</span>
                          </div>
                        </>
                      )}
                      {cls.subject === "Break" && (
                        <h4 className="font-medium text-white">Lunch Break</h4>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Full Week Timetable */}
      <div className="space-y-4">
        {timetable.map((day, dayIndex) => (
          <Card key={dayIndex} className={`shadow-md border-0 ${day.day === currentDay ? "ring-2 ring-indigo-500" : "bg-white/80 backdrop-blur-sm"}`}>
            <CardHeader>
              <CardTitle className="text-lg flex items-center justify-between">
                <span>{day.day}</span>
                {day.day === currentDay && (
                  <Badge className="bg-indigo-500">Today</Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
                {day.classes.map((cls, clsIndex) => (
                  <div 
                    key={clsIndex} 
                    className={`p-3 rounded-lg ${cls.subject === "Break" ? "bg-gray-100" : "bg-gradient-to-br from-indigo-50 to-teal-50"}`}
                  >
                    <div className="flex items-center space-x-1 mb-2 text-xs text-gray-600">
                      <Clock className="w-3 h-3" />
                      <span>{cls.time}</span>
                    </div>
                    {cls.subject !== "Break" ? (
                      <>
                        <h4 className="text-sm text-gray-800 mb-2">{cls.subject}</h4>
                        <div className="space-y-1 text-xs text-gray-600">
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-3 h-3" />
                            <span>{cls.room}</span>
                          </div>
                          <p>{cls.faculty}</p>
                        </div>
                      </>
                    ) : (
                      <h4 className="text-sm text-gray-600">Lunch Break</h4>
                    )}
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
