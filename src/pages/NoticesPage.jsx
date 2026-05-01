import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { MessageSquare, AlertCircle, Info, Calendar } from "lucide-react";

const notices = [
  { 
    id: 1, 
    title: "Semester Exam Schedule Released", 
    date: "2024-08-25", 
    type: "important",
    category: "Exams",
    content: "The final examination schedule for Semester 5 has been released. Please check the academic portal for detailed timings and venues.",
    postedBy: "Examination Cell"
  },
  { 
    id: 2, 
    title: "Library Timings Extended", 
    date: "2024-08-24", 
    type: "general",
    category: "Facilities",
    content: "Library will remain open until 10 PM during exam season starting from September 1st.",
    postedBy: "Library Administration"
  },
  { 
    id: 3, 
    title: "Workshop on AI and Machine Learning", 
    date: "2024-08-23", 
    type: "event",
    category: "Events",
    content: "A three-day workshop on AI and ML will be conducted from September 5-7. Registration is mandatory.",
    postedBy: "Computer Science Dept"
  },
  { 
    id: 4, 
    title: "Fee Payment Deadline Extension", 
    date: "2024-08-22", 
    type: "important",
    category: "Fees",
    content: "The deadline for fee payment has been extended to September 20th. Late fees will be applicable after this date.",
    postedBy: "Accounts Department"
  },
  { 
    id: 5, 
    title: "Sports Day Registration Open", 
    date: "2024-08-21", 
    type: "event",
    category: "Sports",
    content: "Annual sports day will be held on September 15. Register your name with the sports committee by September 5th.",
    postedBy: "Sports Committee"
  },
  { 
    id: 6, 
    title: "Campus Wifi Maintenance", 
    date: "2024-08-20", 
    type: "general",
    category: "IT",
    content: "Campus wifi will be under maintenance on August 28th from 2 PM to 4 PM.",
    postedBy: "IT Department"
  },
  { 
    id: 7, 
    title: "Guest Lecture Series", 
    date: "2024-08-19", 
    type: "event",
    category: "Academic",
    content: "Industry experts will be conducting guest lectures every Friday for the next month. Attendance is mandatory.",
    postedBy: "Academic Affairs"
  },
  { 
    id: 8, 
    title: "Scholarship Applications Open", 
    date: "2024-08-18", 
    type: "important",
    category: "Scholarships",
    content: "Applications for merit-based scholarships are now open. Submit before September 10th.",
    postedBy: "Scholarship Cell"
  },
];

export function NoticesPage() {
  const importantNotices = notices.filter(n => n.type === "important");
  const eventNotices = notices.filter(n => n.type === "event");
  const generalNotices = notices.filter(n => n.type === "general");

  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Notices & Announcements</h2>
        <p className="text-gray-600 font-medium">Stay updated with latest college announcements</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm transition-transform hover:scale-[1.02]">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Important</p>
                <p className="text-3xl font-bold text-gray-800">{importantNotices.length}</p>
              </div>
              <div className="p-3 bg-red-50 rounded-xl">
                <AlertCircle className="w-8 h-8 text-red-500" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm transition-transform hover:scale-[1.02]">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Events</p>
                <p className="text-3xl font-bold text-gray-800">{eventNotices.length}</p>
              </div>
              <div className="p-3 bg-indigo-50 rounded-xl">
                <Calendar className="w-8 h-8 text-indigo-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm transition-transform hover:scale-[1.02]">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">General</p>
                <p className="text-3xl font-bold text-gray-800">{generalNotices.length}</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-xl">
                <Info className="w-8 h-8 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Important Notices */}
      {importantNotices.length > 0 && (
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm mb-6 overflow-hidden">
          <CardHeader className="bg-red-50/50 border-b border-red-100">
            <CardTitle className="text-lg font-bold flex items-center space-x-2 text-red-800">
              <AlertCircle className="w-5 h-5" />
              <span>Important Notices</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {importantNotices.map((notice) => (
                <div key={notice.id} className="p-5 rounded-2xl bg-white border border-red-100 shadow-sm transition-shadow hover:shadow-md">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-lg font-bold text-gray-800">{notice.title}</h4>
                      <Badge variant="destructive" className="text-[10px] uppercase font-bold px-2 py-0.5">Critical</Badge>
                      <Badge variant="outline" className="text-[10px] uppercase font-bold text-gray-400">{notice.category}</Badge>
                    </div>
                    <span className="text-xs font-bold text-gray-400 whitespace-nowrap">{notice.date}</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">{notice.content}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">
                      Issued by: {notice.postedBy}
                    </span>
                    <Button size="sm" variant="outline" className="h-8 border-red-100 hover:bg-red-50 text-red-600 font-bold">
                      Read More
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Event Notices */}
      {eventNotices.length > 0 && (
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm mb-6">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-indigo-500" />
              <span>Upcoming Events</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {eventNotices.map((notice) => (
                <div key={notice.id} className="p-5 rounded-2xl bg-gradient-to-br from-indigo-50 to-teal-50 border border-indigo-50 shadow-sm group">
                  <div className="flex items-center justify-between mb-3">
                    <Badge className="bg-indigo-600 text-white text-[10px] uppercase font-bold">Event</Badge>
                    <span className="text-xs font-bold text-indigo-400/80">{notice.date}</span>
                  </div>
                  <h4 className="text-base font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors">{notice.title}</h4>
                  <p className="text-sm text-gray-600 line-clamp-2 mb-4 leading-relaxed">{notice.content}</p>
                  <div className="flex items-center justify-between border-t border-indigo-100 pt-4">
                    <div className="flex flex-col">
                      <span className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter">Department</span>
                      <span className="text-xs font-bold text-gray-700">{notice.postedBy}</span>
                    </div>
                    <Button size="sm" className="h-8 bg-white text-indigo-600 hover:bg-indigo-600 hover:text-white border border-indigo-100 shadow-sm font-bold">
                      View Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* General Notices */}
      {generalNotices.length > 0 && (
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center space-x-2">
              <MessageSquare className="w-5 h-5 text-blue-500" />
              <span>General Announcements</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-3">
              {generalNotices.map((notice) => (
                <div key={notice.id} className="p-4 rounded-xl bg-gray-50 border border-gray-100 hover:bg-white transition-colors hover:shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-blue-100 rounded-lg shrink-0 mt-1">
                      <Info className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h4 className="text-sm font-bold text-gray-800">{notice.title}</h4>
                        <Badge variant="outline" className="text-[9px] uppercase font-bold text-gray-400 border-gray-200">
                          {notice.category}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-500 mb-3">{notice.content}</p>
                      <div className="flex items-center justify-between text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                        <span>Office: {notice.postedBy}</span>
                        <span>{notice.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}