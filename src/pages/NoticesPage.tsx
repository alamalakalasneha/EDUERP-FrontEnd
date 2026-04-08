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
        <h2 className="text-2xl text-gray-800 mb-2">Notices & Announcements</h2>
        <p className="text-gray-600">Stay updated with latest college announcements</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Important</p>
                <p className="text-2xl text-gray-800">{importantNotices.length}</p>
              </div>
              <AlertCircle className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Events</p>
                <p className="text-2xl text-gray-800">{eventNotices.length}</p>
              </div>
              <Calendar className="w-8 h-8 text-indigo-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">General</p>
                <p className="text-2xl text-gray-800">{generalNotices.length}</p>
              </div>
              <Info className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Important Notices */}
      {importantNotices.length > 0 && (
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm mb-6">
          <CardHeader>
            <CardTitle className="text-lg flex items-center space-x-2">
              <AlertCircle className="w-5 h-5 text-red-500" />
              <span>Important Notices</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {importantNotices.map((notice) => (
                <div key={notice.id} className="p-4 rounded-lg bg-gradient-to-r from-red-50 to-orange-50 border border-red-200">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="text-gray-800">{notice.title}</h4>
                        <Badge variant="destructive" className="text-xs">Important</Badge>
                        <Badge variant="outline" className="text-xs">{notice.category}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{notice.content}</p>
                      <div className="flex items-center justify-between text-xs text-gray-600">
                        <span>Posted by: {notice.postedBy}</span>
                        <span>{notice.date}</span>
                      </div>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="mt-2">Read More</Button>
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
            <CardTitle className="text-lg flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-indigo-500" />
              <span>Upcoming Events</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {eventNotices.map((notice) => (
                <div key={notice.id} className="p-4 rounded-lg bg-gradient-to-r from-indigo-50 to-teal-50">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="text-gray-800">{notice.title}</h4>
                        <Badge className="bg-indigo-100 text-indigo-800 text-xs">Event</Badge>
                        <Badge variant="outline" className="text-xs">{notice.category}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{notice.content}</p>
                      <div className="flex items-center justify-between text-xs text-gray-600">
                        <span>Posted by: {notice.postedBy}</span>
                        <span>{notice.date}</span>
                      </div>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="mt-2">View Details</Button>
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
            <CardTitle className="text-lg flex items-center space-x-2">
              <MessageSquare className="w-5 h-5 text-blue-500" />
              <span>General Announcements</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {generalNotices.map((notice) => (
                <div key={notice.id} className="p-4 rounded-lg bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Info className="w-4 h-4 text-blue-500" />
                        <h4 className="text-sm text-gray-800">{notice.title}</h4>
                        <Badge variant="outline" className="text-xs">{notice.category}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{notice.content}</p>
                      <div className="flex items-center justify-between text-xs text-gray-600">
                        <span>Posted by: {notice.postedBy}</span>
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
