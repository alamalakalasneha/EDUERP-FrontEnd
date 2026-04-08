import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { TrendingUp, Award, BarChart } from "lucide-react";

const semesterMarks = [
  { 
    semester: "Semester 5 (Current)", 
    subjects: [
      { subject: "Computer Science", marks: 85, total: 100, grade: "A" },
      { subject: "Mathematics", marks: 78, total: 100, grade: "B+" },
      { subject: "Physics", marks: 92, total: 100, grade: "A+" },
      { subject: "Electronics", marks: 80, total: 100, grade: "A-" },
    ],
    sgpa: 8.5
  },
  { 
    semester: "Semester 4", 
    subjects: [
      { subject: "Programming", marks: 88, total: 100, grade: "A" },
      { subject: "Data Structures", marks: 90, total: 100, grade: "A+" },
      { subject: "Discrete Math", marks: 82, total: 100, grade: "A-" },
      { subject: "Digital Electronics", marks: 85, total: 100, grade: "A" },
    ],
    sgpa: 8.8
  },
];

export function MarksPage() {
  const cgpa = 8.5;
  const currentSemester = semesterMarks[0];

  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl text-gray-800 mb-2">Marks & Grades</h2>
        <p className="text-gray-600">View your academic performance</p>
      </div>

      {/* CGPA Card */}
      <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm mb-6">
        <CardHeader>
          <CardTitle className="text-lg flex items-center space-x-2">
            <Award className="w-5 h-5 text-indigo-600" />
            <span>Overall Performance</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Cumulative GPA</p>
              <span className="text-4xl text-gray-800">{cgpa}</span>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-800 text-lg px-4 py-2">
              Excellent
            </Badge>
          </div>
          <Progress value={(cgpa / 10) * 100} className="h-3" />
        </CardContent>
      </Card>

      {/* Current Semester Detailed Marks */}
      <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm mb-6">
        <CardHeader>
          <CardTitle className="text-lg flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-teal-600" />
              <span>{currentSemester.semester}</span>
            </div>
            <Badge variant="secondary" className="bg-indigo-100 text-indigo-800">
              SGPA: {currentSemester.sgpa}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {currentSemester.subjects.map((item, index) => (
              <div key={index} className="p-4 rounded-lg bg-gray-50">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-gray-800">{item.subject}</h4>
                  <Badge variant="secondary" className="bg-indigo-100 text-indigo-800">
                    {item.grade}
                  </Badge>
                </div>
                <div className="mb-2">
                  <Progress value={(item.marks / item.total) * 100} className="h-2" />
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Marks: {item.marks}/{item.total}</span>
                  <span>Percentage: {((item.marks / item.total) * 100).toFixed(1)}%</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Previous Semesters */}
      <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-lg flex items-center space-x-2">
            <BarChart className="w-5 h-5 text-indigo-600" />
            <span>Previous Semesters</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {semesterMarks.slice(1).map((sem, semIndex) => (
              <div key={semIndex}>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-gray-800">{sem.semester}</h4>
                  <Badge variant="secondary" className="bg-teal-100 text-teal-800">
                    SGPA: {sem.sgpa}
                  </Badge>
                </div>
                <div className="space-y-3">
                  {sem.subjects.map((subject, subIndex) => (
                    <div key={subIndex} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                      <div className="flex-1">
                        <p className="text-sm text-gray-800">{subject.subject}</p>
                        <div className="w-48 mt-1">
                          <Progress value={(subject.marks / subject.total) * 100} className="h-1.5" />
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className="text-sm text-gray-600">{subject.marks}/{subject.total}</span>
                        <Badge variant="secondary" className="text-xs">{subject.grade}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
