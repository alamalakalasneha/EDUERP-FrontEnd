import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { Badge } from "../../components/ui/badge";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { 
  MessageSquare, 
  Plus,
  Search,
  Edit,
  Trash2,
  Clock,
  Users
} from "lucide-react";

const notices = [
  {
    id: 1,
    title: "Mid-Term Exam Schedule Released",
    content: "The mid-term examination schedule for Fall 2024 has been released. Please check the academic portal for details.",
    date: "2024-10-28",
    course: "CS301",
    courseName: "Data Structures & Algorithms",
    priority: "high",
    views: 45
  },
  {
    id: 2,
    title: "Assignment Deadline Extension",
    content: "Assignment 2 deadline has been extended to November 8, 2024 due to technical difficulties.",
    date: "2024-10-26",
    course: "CS302",
    courseName: "Database Management Systems",
    priority: "medium",
    views: 38
  },
  {
    id: 3,
    title: "Lab Session Rescheduled",
    content: "Tomorrow's lab session is rescheduled from 9 AM to 2 PM in Lab 302.",
    date: "2024-10-25",
    course: "CS303",
    courseName: "Operating Systems",
    priority: "high",
    views: 35
  },
  {
    id: 4,
    title: "Guest Lecture on Cloud Computing",
    content: "A guest lecture on Cloud Computing will be conducted on November 5, 2024 at 11 AM in Auditorium.",
    date: "2024-10-24",
    course: "all",
    courseName: "All Courses",
    priority: "low",
    views: 120
  },
  {
    id: 5,
    title: "Project Submission Guidelines",
    content: "Please refer to the updated project submission guidelines posted on the course portal.",
    date: "2024-10-23",
    course: "CS305",
    courseName: "Software Engineering",
    priority: "medium",
    views: 42
  },
];

export function NoticesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("all");

  const filteredNotices = notices.filter(notice => {
    const matchesSearch = notice.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         notice.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCourse = selectedCourse === "all" || notice.course === selectedCourse;
    return matchesSearch && matchesCourse;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "destructive";
      case "medium": return "secondary";
      case "low": return "outline";
      default: return "outline";
    }
  };

  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl text-gray-800 mb-2">Notices & Announcements</h2>
        <p className="text-gray-600">Create and manage course notices</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Create Notice Form */}
        <div className="lg:col-span-1">
          <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm sticky top-24">
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Plus className="w-5 h-5 text-blue-600" />
                <span>Create Notice</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm text-gray-600 mb-2 block">Course</label>
                <Select defaultValue="CS301">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Courses</SelectItem>
                    <SelectItem value="CS301">CS301 - DSA</SelectItem>
                    <SelectItem value="CS302">CS302 - DBMS</SelectItem>
                    <SelectItem value="CS303">CS303 - OS</SelectItem>
                    <SelectItem value="CS304">CS304 - CN</SelectItem>
                    <SelectItem value="CS305">CS305 - SE</SelectItem>
                    <SelectItem value="CS306">CS306 - WT</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm text-gray-600 mb-2 block">Priority</label>
                <Select defaultValue="medium">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm text-gray-600 mb-2 block">Title</label>
                <Input placeholder="Notice title..." />
              </div>

              <div>
                <label className="text-sm text-gray-600 mb-2 block">Content</label>
                <Textarea 
                  placeholder="Notice content..."
                  rows={6}
                  className="resize-none"
                />
              </div>

              <Button className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700">
                <Plus className="w-4 h-4 mr-2" />
                Post Notice
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Notices List */}
        <div className="lg:col-span-2">
          {/* Filters */}
          <div className="flex items-center space-x-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search notices..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white border-gray-200"
              />
            </div>
            <Select value={selectedCourse} onValueChange={setSelectedCourse}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Courses</SelectItem>
                <SelectItem value="CS301">CS301</SelectItem>
                <SelectItem value="CS302">CS302</SelectItem>
                <SelectItem value="CS303">CS303</SelectItem>
                <SelectItem value="CS304">CS304</SelectItem>
                <SelectItem value="CS305">CS305</SelectItem>
                <SelectItem value="CS306">CS306</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-4 text-center">
                <p className="text-sm text-gray-600 mb-1">Total Notices</p>
                <p className="text-2xl text-gray-800">{filteredNotices.length}</p>
              </CardContent>
            </Card>
            <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-4 text-center">
                <p className="text-sm text-gray-600 mb-1">This Week</p>
                <p className="text-2xl text-gray-800">{filteredNotices.filter(n => new Date(n.date) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length}</p>
              </CardContent>
            </Card>
            <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-4 text-center">
                <p className="text-sm text-gray-600 mb-1">Total Views</p>
                <p className="text-2xl text-gray-800">{filteredNotices.reduce((sum, n) => sum + n.views, 0)}</p>
              </CardContent>
            </Card>
          </div>

          {/* Notices */}
          <div className="space-y-4">
            {filteredNotices.map((notice) => (
              <Card key={notice.id} className="shadow-md border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge variant="outline" className="text-xs">{notice.course}</Badge>
                        <Badge variant={getPriorityColor(notice.priority)} className="text-xs">
                          {notice.priority}
                        </Badge>
                        <span className="text-xs text-gray-500">•</span>
                        <span className="text-xs text-gray-500">{notice.courseName}</span>
                      </div>
                      <h3 className="text-lg text-gray-800 mb-2">{notice.title}</h3>
                      <p className="text-sm text-gray-600 mb-3">{notice.content}</p>
                      
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{new Date(notice.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="w-3 h-3" />
                          <span>{notice.views} views</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 ml-4">
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
