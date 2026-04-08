import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { 
  ClipboardCheck, 
  Plus,
  Download,
  Eye,
  CheckCircle,
  Clock,
  XCircle
} from "lucide-react";

const courses = [
  { id: 1, name: "Data Structures & Algorithms", code: "CS301" },
  { id: 2, name: "Database Management Systems", code: "CS302" },
  { id: 3, name: "Operating Systems", code: "CS303" },
];

const assignments = [
  { 
    id: 1, 
    title: "Assignment 1 - Searching Algorithms", 
    course: "CS301",
    dueDate: "2024-10-25",
    totalMarks: 20,
    submissions: 42,
    totalStudents: 45,
    graded: 38,
    status: "active"
  },
  { 
    id: 2, 
    title: "Assignment 2 - Sorting Algorithms", 
    course: "CS301",
    dueDate: "2024-11-05",
    totalMarks: 20,
    submissions: 38,
    totalStudents: 45,
    graded: 20,
    status: "active"
  },
  { 
    id: 3, 
    title: "Assignment 3 - Tree Traversals", 
    course: "CS301",
    dueDate: "2024-11-15",
    totalMarks: 25,
    submissions: 25,
    totalStudents: 45,
    graded: 0,
    status: "active"
  },
];

const submissions = [
  { id: 1, student: "John Smith", rollNo: "2021CS101", submittedOn: "2024-10-24", marks: 18, totalMarks: 20, graded: true },
  { id: 2, student: "Jane Doe", rollNo: "2021CS102", submittedOn: "2024-10-23", marks: 19, totalMarks: 20, graded: true },
  { id: 3, student: "Mike Johnson", rollNo: "2021CS103", submittedOn: "2024-10-25", marks: 0, totalMarks: 20, graded: false },
  { id: 4, student: "Sarah Williams", rollNo: "2021CS104", submittedOn: "2024-10-24", marks: 20, totalMarks: 20, graded: true },
  { id: 5, student: "Robert Brown", rollNo: "2021CS105", submittedOn: "2024-10-22", marks: 17, totalMarks: 20, graded: true },
];

export function AssignmentsGradingPage() {
  const [selectedCourse, setSelectedCourse] = useState(courses[0].code);
  const [selectedAssignment, setSelectedAssignment] = useState<number | null>(1);

  const filteredAssignments = assignments.filter(a => a.course === selectedCourse);
  const currentAssignment = assignments.find(a => a.id === selectedAssignment);

  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl text-gray-800 mb-2">Assignments & Grading</h2>
        <p className="text-gray-600">Create assignments and grade student submissions</p>
      </div>

      {/* Course Selection */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <Select value={selectedCourse} onValueChange={setSelectedCourse}>
            <SelectTrigger className="w-80">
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
        <Button className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700">
          <Plus className="w-4 h-4 mr-2" />
          Create Assignment
        </Button>
      </div>

      <Tabs defaultValue="assignments">
        <TabsList>
          <TabsTrigger value="assignments">All Assignments</TabsTrigger>
          <TabsTrigger value="grading">Grading</TabsTrigger>
        </TabsList>

        <TabsContent value="assignments" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredAssignments.map((assignment) => (
              <Card key={assignment.id} className="shadow-md border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-base">{assignment.title}</CardTitle>
                    <Badge 
                      variant={assignment.status === "active" ? "secondary" : "outline"}
                      className="text-xs"
                    >
                      {assignment.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">Due: {new Date(assignment.dueDate).toLocaleDateString()}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-gradient-to-r from-blue-50 to-teal-50">
                      <p className="text-xs text-gray-600 mb-1">Submissions</p>
                      <p className="text-lg text-gray-800">{assignment.submissions}/{assignment.totalStudents}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50">
                      <p className="text-xs text-gray-600 mb-1">Graded</p>
                      <p className="text-lg text-gray-800">{assignment.graded}/{assignment.submissions}</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-gray-50">
                    <p className="text-xs text-gray-600 mb-1">Total Marks</p>
                    <p className="text-xl text-gray-800">{assignment.totalMarks}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      onClick={() => setSelectedAssignment(assignment.id)}
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="grading" className="mt-6">
          {currentAssignment && (
            <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{currentAssignment.title}</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">
                      Grading Progress: {currentAssignment.graded}/{currentAssignment.submissions} submissions
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className="bg-gradient-to-r from-blue-600 to-teal-600">
                      Total: {currentAssignment.totalMarks} marks
                    </Badge>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export Grades
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {/* Stats */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                  <div className="p-4 rounded-lg bg-gradient-to-r from-blue-50 to-teal-50 text-center">
                    <CheckCircle className="w-6 h-6 text-green-600 mx-auto mb-2" />
                    <p className="text-2xl text-gray-800 mb-1">{currentAssignment.graded}</p>
                    <p className="text-xs text-gray-600">Graded</p>
                  </div>
                  <div className="p-4 rounded-lg bg-gradient-to-r from-orange-50 to-yellow-50 text-center">
                    <Clock className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                    <p className="text-2xl text-gray-800 mb-1">{currentAssignment.submissions - currentAssignment.graded}</p>
                    <p className="text-xs text-gray-600">Pending</p>
                  </div>
                  <div className="p-4 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 text-center">
                    <CheckCircle className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                    <p className="text-2xl text-gray-800 mb-1">{currentAssignment.submissions}</p>
                    <p className="text-xs text-gray-600">Submitted</p>
                  </div>
                  <div className="p-4 rounded-lg bg-gradient-to-r from-red-50 to-pink-50 text-center">
                    <XCircle className="w-6 h-6 text-red-600 mx-auto mb-2" />
                    <p className="text-2xl text-gray-800 mb-1">{currentAssignment.totalStudents - currentAssignment.submissions}</p>
                    <p className="text-xs text-gray-600">Not Submitted</p>
                  </div>
                </div>

                {/* Submissions List */}
                <div className="space-y-3">
                  <h3 className="text-sm font-medium text-gray-700 mb-3">Student Submissions</h3>
                  {submissions.map((submission) => (
                    <div 
                      key={submission.id} 
                      className={`p-4 rounded-lg border ${
                        submission.graded 
                          ? "bg-green-50 border-green-200" 
                          : "bg-orange-50 border-orange-200"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h4 className="text-sm text-gray-800">{submission.student}</h4>
                            <Badge variant="outline" className="text-xs">{submission.rollNo}</Badge>
                            {submission.graded ? (
                              <Badge className="bg-green-600 text-xs">Graded</Badge>
                            ) : (
                              <Badge className="bg-orange-600 text-xs">Pending</Badge>
                            )}
                          </div>
                          <div className="flex items-center space-x-4 text-xs text-gray-600">
                            <span>Submitted: {new Date(submission.submittedOn).toLocaleDateString()}</span>
                            {submission.graded && (
                              <span className="text-green-700 font-medium">
                                Marks: {submission.marks}/{submission.totalMarks}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </Button>
                          {!submission.graded && (
                            <Button 
                              className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
                              size="sm"
                            >
                              Grade
                            </Button>
                          )}
                          {submission.graded && (
                            <Button variant="outline" size="sm">
                              Edit Marks
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
