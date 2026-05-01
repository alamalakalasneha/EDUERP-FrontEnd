import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { useNavigate } from "react-router";
import { ArrowLeft, Save } from "lucide-react";

export function AddCoursePage() {
  const navigate = useNavigate();

  return (
    <div className="flex-1 p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <Button 
            variant="ghost" 
            onClick={() => navigate(-1)} 
            className="mb-2 p-0 hover:bg-transparent text-indigo-600 font-bold"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Courses
          </Button>
          <h2 className="text-2xl font-bold text-gray-800">Add New Course</h2>
          <p className="text-gray-600">Create a new course and set up the syllabus</p>
        </div>
      </div>

      <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm max-w-2xl">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-gray-800">Course Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase">Course Code</label>
              <Input placeholder="e.g. CS301" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase">Course Name</label>
              <Input placeholder="e.g. Data Structures" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase">Description</label>
            <Textarea placeholder="Enter course objectives..." className="min-h-[100px]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase">Semester</label>
              <Input placeholder="e.g. Fall 2026" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase">Department</label>
              <Input placeholder="Computer Science" />
            </div>
          </div>

          <div className="pt-4 flex gap-3">
            <Button className="bg-indigo-600 hover:bg-indigo-700 font-bold px-8">
              <Save className="w-4 h-4 mr-2" /> Save Course
            </Button>
            <Button variant="outline" onClick={() => navigate(-1)}>Cancel</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}