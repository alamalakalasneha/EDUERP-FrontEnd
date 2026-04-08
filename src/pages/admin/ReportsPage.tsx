import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { FileText, Download, TrendingUp, BarChart, PieChart, Calendar } from "lucide-react";

const reports = [
  { 
    id: 1, 
    name: "Student Attendance Report", 
    category: "Attendance", 
    generated: "2024-08-25",
    status: "ready",
    size: "2.5 MB"
  },
  { 
    id: 2, 
    name: "Fee Collection Report - August", 
    category: "Finance", 
    generated: "2024-08-26",
    status: "ready",
    size: "1.8 MB"
  },
  { 
    id: 3, 
    name: "Faculty Performance Analysis", 
    category: "Performance", 
    generated: "2024-08-20",
    status: "ready",
    size: "3.2 MB"
  },
  { 
    id: 4, 
    name: "Exam Results Summary - Semester 4", 
    category: "Academics", 
    generated: "2024-08-15",
    status: "ready",
    size: "4.1 MB"
  },
  { 
    id: 5, 
    name: "Department Budget Utilization", 
    category: "Finance", 
    generated: "2024-08-22",
    status: "ready",
    size: "1.5 MB"
  },
  { 
    id: 6, 
    name: "Student Enrollment Trends", 
    category: "Admissions", 
    generated: "2024-08-18",
    status: "processing",
    size: "-"
  },
];

const reportTemplates = [
  { name: "Monthly Attendance", icon: BarChart, category: "Attendance" },
  { name: "Financial Summary", icon: TrendingUp, category: "Finance" },
  { name: "Academic Performance", icon: PieChart, category: "Academics" },
  { name: "Department Analysis", icon: FileText, category: "Analysis" },
];

export function ReportsPage() {
  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl text-gray-800 mb-2">Reports & Analytics</h2>
        <p className="text-gray-600">Generate and download various institutional reports</p>
      </div>

      {/* Quick Generate */}
      <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm mb-6">
        <CardHeader>
          <CardTitle className="text-lg flex items-center space-x-2">
            <FileText className="w-5 h-5 text-indigo-600" />
            <span>Quick Generate</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {reportTemplates.map((template, index) => (
              <Button 
                key={index}
                variant="outline"
                className="h-24 flex flex-col items-center justify-center space-y-2 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-teal-50"
              >
                <template.icon className="w-6 h-6 text-indigo-600" />
                <div className="text-center">
                  <p className="text-sm text-gray-800">{template.name}</p>
                  <p className="text-xs text-gray-600">{template.category}</p>
                </div>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Total Reports</p>
            <p className="text-2xl text-gray-800">{reports.length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Ready to Download</p>
            <p className="text-2xl text-gray-800">{reports.filter(r => r.status === "ready").length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Processing</p>
            <p className="text-2xl text-gray-800">{reports.filter(r => r.status === "processing").length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">This Month</p>
            <p className="text-2xl text-gray-800">12</p>
          </CardContent>
        </Card>
      </div>

      {/* Reports List */}
      <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg flex items-center space-x-2">
              <FileText className="w-5 h-5 text-teal-600" />
              <span>Generated Reports</span>
            </CardTitle>
            <Button variant="outline" size="sm">
              <Calendar className="w-4 h-4 mr-2" />
              Filter by Date
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {reports.map((report) => (
              <div key={report.id} className="p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-teal-500 rounded-lg flex items-center justify-center">
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-1">
                        <h4 className="text-gray-800">{report.name}</h4>
                        <Badge variant="outline" className="text-xs">{report.category}</Badge>
                        <Badge 
                          variant={report.status === "ready" ? "secondary" : "destructive"}
                          className={report.status === "ready" ? "bg-green-100 text-green-800 text-xs" : "text-xs"}
                        >
                          {report.status}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-6 text-sm text-gray-600">
                        <span className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>Generated: {report.generated}</span>
                        </span>
                        {report.size !== "-" && <span>Size: {report.size}</span>}
                      </div>
                    </div>
                  </div>
                  {report.status === "ready" && (
                    <Button size="sm" className="bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-700 hover:to-teal-700">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  )}
                  {report.status === "processing" && (
                    <Button size="sm" variant="outline" disabled>
                      Processing...
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
