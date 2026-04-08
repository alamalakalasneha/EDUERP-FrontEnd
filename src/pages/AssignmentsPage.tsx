import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { FileText, Upload, CheckCircle, Clock, AlertCircle, X } from "lucide-react";

type Assignment = {
  id: number;
  title: string;
  subject: string;
  description: string;
  dueDate: string;
  status: string;
  marks: number;
  submittedDate?: string;
  scoredMarks?: number;
};

const assignments: Assignment[] = [
  { 
    id: 1, 
    title: "Data Structures Project", 
    subject: "Computer Science", 
    description: "Implement Binary Search Tree with operations",
    dueDate: "2024-08-28", 
    status: "pending",
    marks: 20
  },
  { 
    id: 2, 
    title: "Linear Algebra Quiz", 
    subject: "Mathematics", 
    description: "Complete online quiz on matrices",
    dueDate: "2024-08-30", 
    status: "submitted",
    marks: 15,
    submittedDate: "2024-08-25"
  },
  { 
    id: 3, 
    title: "Digital Logic Report", 
    subject: "Electronics", 
    description: "Report on combinational circuits",
    dueDate: "2024-09-02", 
    status: "pending",
    marks: 25
  },
  { 
    id: 4, 
    title: "Physics Lab Report", 
    subject: "Physics", 
    description: "Experiment on projectile motion",
    dueDate: "2024-09-05", 
    status: "pending",
    marks: 20
  },
  { 
    id: 5, 
    title: "Algorithm Analysis", 
    subject: "Computer Science", 
    description: "Time complexity analysis assignment",
    dueDate: "2024-08-20", 
    status: "graded",
    marks: 18,
    scoredMarks: 16
  },
];

export function AssignmentsPage() {
  const [viewAssignment, setViewAssignment] = useState<Assignment | null>(null);
  const [submitAssignment, setSubmitAssignment] = useState<Assignment | null>(null);
  const [submitNote, setSubmitNote] = useState("");
  const [submitted, setSubmitted] = useState<number[]>([]);

  const allAssignments = assignments.map(a =>
    submitted.includes(a.id) ? { ...a, status: "submitted", submittedDate: new Date().toISOString().split("T")[0] } : a
  );

  const pendingAssignments = allAssignments.filter(a => a.status === "pending");
  const submittedAssignments = allAssignments.filter(a => a.status === "submitted");
  const gradedAssignments = allAssignments.filter(a => a.status === "graded");

  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setSelectedFile(e.target.files[0]);
  };

  const handleSubmit = () => {
    if (submitAssignment) {
      setSubmitted(prev => [...prev, submitAssignment.id]);
      setSelectedFile(null);
      setSubmitAssignment(null);
      setSubmitNote("");
    }
  };

  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl text-gray-800 mb-2">Assignments</h2>
        <p className="text-gray-600">Manage and track your assignments</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending</p>
                <p className="text-2xl text-gray-800">{pendingAssignments.length}</p>
              </div>
              <AlertCircle className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Submitted</p>
                <p className="text-2xl text-gray-800">{submittedAssignments.length}</p>
              </div>
              <Clock className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Graded</p>
                <p className="text-2xl text-gray-800">{gradedAssignments.length}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pending Assignments */}
      {pendingAssignments.length > 0 && (
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm mb-6">
          <CardHeader>
            <CardTitle className="text-lg flex items-center space-x-2">
              <AlertCircle className="w-5 h-5 text-red-500" />
              <span>Pending Assignments</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingAssignments.map((assignment) => (
                <div key={assignment.id} className="p-4 rounded-lg bg-gray-50">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="text-gray-800">{assignment.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{assignment.description}</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <Badge variant="outline">{assignment.subject}</Badge>
                        <span className="text-xs text-gray-600">Due: {assignment.dueDate}</span>
                        <span className="text-xs text-gray-600">Marks: {assignment.marks}</span>
                      </div>
                    </div>
                    <Badge variant="destructive">Pending</Badge>
                  </div>
                  <div className="flex space-x-2 mt-3">
                    <Button size="sm" className="bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-700 hover:to-teal-700" onClick={() => setSubmitAssignment(assignment)}>
                      <Upload className="w-4 h-4 mr-2" />
                      Submit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setViewAssignment(assignment)}>View Details</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Submitted Assignments */}
      {submittedAssignments.length > 0 && (
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm mb-6">
          <CardHeader>
            <CardTitle className="text-lg flex items-center space-x-2">
              <Clock className="w-5 h-5 text-yellow-500" />
              <span>Submitted (Under Review)</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {submittedAssignments.map((assignment) => (
                <div key={assignment.id} className="p-4 rounded-lg bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="text-gray-800">{assignment.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{assignment.description}</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <Badge variant="outline">{assignment.subject}</Badge>
                        <span className="text-xs text-gray-600">Submitted: {assignment.submittedDate}</span>
                        <span className="text-xs text-gray-600">Max Marks: {assignment.marks}</span>
                      </div>
                    </div>
                    <Badge className="bg-yellow-100 text-yellow-800">Under Review</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Graded Assignments */}
      {gradedAssignments.length > 0 && (
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span>Graded Assignments</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {gradedAssignments.map((assignment) => (
                <div key={assignment.id} className="p-4 rounded-lg bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="text-gray-800">{assignment.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{assignment.description}</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <Badge variant="outline">{assignment.subject}</Badge>
                        <span className="text-xs text-gray-600">
                          Score: {assignment.scoredMarks}/{assignment.marks}
                        </span>
                        <span className="text-xs text-gray-600">
                          {((assignment.scoredMarks! / assignment.marks) * 100).toFixed(1)}%
                        </span>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Graded</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
      {/* View Details Modal */}
      {viewAssignment && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg text-gray-800">Assignment Details</h3>
              <button onClick={() => setViewAssignment(null)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-gray-500">Title</p>
                <p className="text-gray-800">{viewAssignment.title}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Subject</p>
                <p className="text-gray-800">{viewAssignment.subject}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Description</p>
                <p className="text-gray-700 text-sm">{viewAssignment.description}</p>
              </div>
              <div className="flex space-x-6">
                <div>
                  <p className="text-xs text-gray-500">Due Date</p>
                  <p className="text-gray-800">{viewAssignment.dueDate}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Max Marks</p>
                  <p className="text-gray-800">{viewAssignment.marks}</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500">Status</p>
                <Badge variant="destructive">Pending</Badge>
              </div>
            </div>
            <div className="flex space-x-2 mt-6">
              <Button variant="outline" className="flex-1" onClick={() => setViewAssignment(null)}>Close</Button>
              <Button
                className="flex-1 bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-700 hover:to-teal-700"
                onClick={() => { setSubmitAssignment(viewAssignment); setViewAssignment(null); }}
              >
                <Upload className="w-4 h-4 mr-2" />
                Submit Now
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Submit Modal */}
      {submitAssignment && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg text-gray-800">Submit Assignment</h3>
              <button onClick={() => setSubmitAssignment(null)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-gray-600 mb-4">Submitting: <span className="text-gray-800">{submitAssignment.title}</span></p>
            <label className="border-2 border-dashed border-indigo-200 rounded-xl p-6 text-center mb-4 cursor-pointer hover:border-indigo-400 transition-colors block">
              <input
                type="file"
                accept=".pdf,.doc,.docx,.zip"
                className="hidden"
                onChange={handleFileChange}
              />
              <Upload className="w-8 h-8 text-indigo-400 mx-auto mb-2" />
              {selectedFile ? (
                <>
                  <p className="text-sm text-indigo-700 font-medium">{selectedFile.name}</p>
                  <p className="text-xs text-gray-400 mt-1">{(selectedFile.size / 1024).toFixed(1)} KB</p>
                </>
              ) : (
                <>
                  <p className="text-sm text-gray-600">Click to upload file</p>
                  <p className="text-xs text-gray-400 mt-1">PDF, DOC, ZIP up to 10MB</p>
                </>
              )}
            </label>
            <textarea
              placeholder="Add a note to your submission (optional)..."
              value={submitNote}
              onChange={e => setSubmitNote(e.target.value)}
              className="w-full border border-gray-200 rounded-lg p-3 text-sm text-gray-700 resize-none focus:outline-none focus:border-indigo-400"
              rows={3}
            />
            <div className="flex space-x-2 mt-4">
              <Button variant="outline" className="flex-1" onClick={() => setSubmitAssignment(null)}>Cancel</Button>
              <Button
                className="flex-1 bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-700 hover:to-teal-700"
                onClick={handleSubmit}
              >
                <Upload className="w-4 h-4 mr-2" />
                Confirm Submit
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
