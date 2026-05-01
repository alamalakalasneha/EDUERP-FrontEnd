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
  const todaysSchedule = timetable.find(t => t.day === currentDay);

  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Weekly Timetable</h2>
        <p className="text-gray-600 font-medium">Your class schedule for the academic week</p>
      </div>

      {/* Current Day Highlight */}
      {todaysSchedule && (
        <Card className="shadow-lg border-0 bg-gradient-to-r from-indigo-600 to-teal-500 text-white mb-8">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Today's Schedule — {currentDay}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-3">
              {todaysSchedule.classes.map((cls, index) => (
                <div 
                  key={index} 
                  className={`p-4 rounded-xl shadow-sm transition-all ${
                    cls.subject === "Break" 
                      ? "bg-white/10 backdrop-blur-md border border-white/20" 
                      : "bg-white/95 border border-indigo-100"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className={cls.subject === "Break" ? "text-white" : "text-gray-800"}>
                      <div className="flex items-center space-x-2 mb-1.5 opacity-80">
                        <Clock className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-wider">{cls.time}</span>
                      </div>
                      
                      {cls.subject !== "Break" ? (
                        <>
                          <h4 className="text-base font-bold leading-tight mb-2">{cls.subject}</h4>
                          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
                            <span className="flex items-center gap-1 bg-indigo-50 text-indigo-600 px-2 py-1 rounded-md">
                              <MapPin className="w-3 h-3" />
                              {cls.room}
                            </span>
                            <span className="text-gray-500 italic">Faculty: {cls.faculty}</span>
                          </div>
                        </>
                      ) : (
                        <h4 className="text-base font-bold italic">Lunch Break</h4>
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
      <div className="space-y-6">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em] px-1">Full Weekly View</h3>
        {timetable.map((day, dayIndex) => (
          <Card 
            key={dayIndex} 
            className={`shadow-md border-0 transition-all ${
              day.day === currentDay 
                ? "ring-2 ring-indigo-500 bg-white" 
                : "bg-white/70 backdrop-blur-sm"
            }`}
          >
            <CardHeader className="py-4">
              <CardTitle className="text-md font-bold flex items-center justify-between">
                <span className={day.day === currentDay ? "text-indigo-600" : "text-gray-700"}>
                  {day.day}
                </span>
                {day.day === currentDay && (
                  <Badge className="bg-indigo-500 hover:bg-indigo-600 text-[10px] uppercase font-bold tracking-tighter">
                    Today
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {day.classes.map((cls, clsIndex) => (
                  <div 
                    key={clsIndex} 
                    className={`p-4 rounded-2xl border transition-colors ${
                      cls.subject === "Break" 
                        ? "bg-gray-50/50 border-gray-100" 
                        : "bg-gradient-to-br from-indigo-50 to-teal-50 border-indigo-50 hover:border-indigo-200"
                    }`}
                  >
                    <div className="flex items-center space-x-1.5 mb-3 text-[10px] font-bold text-gray-400 uppercase">
                      <Clock className="w-3 h-3" />
                      <span>{cls.time}</span>
                    </div>
                    
                    {cls.subject !== "Break" ? (
                      <>
                        <h4 className="text-sm font-bold text-gray-800 mb-3 leading-snug h-10 line-clamp-2">
                          {cls.subject}
                        </h4>
                        <div className="space-y-2 border-t border-indigo-100 pt-3">
                          <div className="flex items-center space-x-1 text-[11px] font-bold text-indigo-500">
                            <MapPin className="w-3 h-3" />
                            <span>{cls.room}</span>
                          </div>
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter truncate">
                            {cls.faculty}
                          </p>
                        </div>
                      </>
                    ) : (
                      <div className="flex items-center justify-center h-20">
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest italic">Break</h4>
                      </div>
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