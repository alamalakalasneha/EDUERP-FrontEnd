import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { FileText, Upload, CheckCircle, Clock, AlertCircle, X } from "lucide-react";

const assignments = [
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
  const [viewAssignment, setViewAssignment] = useState(null);
  const [submitAssignment, setSubmitAssignment] = useState(null);
  const [submitNote, setSubmitNote] = useState("");
  const [submitted, setSubmitted] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);

  const allAssignments = assignments.map(a =>
    submitted.includes(a.id) ? { ...a, status: "submitted", submittedDate: new Date().toISOString().split("T")[0] } : a
  );

  const pendingAssignments = allAssignments.filter(a => a.status === "pending");
  const submittedAssignments = allAssignments.filter(a => a.status === "submitted");
  const gradedAssignments = allAssignments.filter(a => a.status === "graded");

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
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
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Assignments</h2>
        <p className="text-gray-600">Manage and track your assignments</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-gray-800">{pendingAssignments.length}</p>
              </div>
              <AlertCircle className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Submitted</p>
                <p className="text-2xl font-bold text-gray-800">{submittedAssignments.length}</p>
              </div>
              <Clock className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Graded</p>
                <p className="text-2xl font-bold text-gray-800">{gradedAssignments.length}</p>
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
            <CardTitle className="text-lg font-semibold flex items-center space-x-2">
              <AlertCircle className="w-5 h-5 text-red-500" />
              <span>Pending Assignments</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingAssignments.map((assignment) => (
                <div key={assignment.id} className="p-4 rounded-lg bg-gray-50 border border-gray-100">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800">{assignment.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{assignment.description}</p>
                      <div className="flex flex-wrap items-center gap-4 mt-2">
                        <Badge variant="outline" className="bg-white">{assignment.subject}</Badge>
                        <span className="text-xs font-medium text-gray-500">Due: {assignment.dueDate}</span>
                        <span className="text-xs font-medium text-gray-500">Marks: {assignment.marks}</span>
                      </div>
                    </div>
                    <Badge variant="destructive" className="uppercase text-[10px]">Pending</Badge>
                  </div>
                  <div className="flex space-x-2 mt-3">
                    <Button 
                      size="sm" 
                      className="bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-700 hover:to-teal-700 text-white shadow-sm" 
                      onClick={() => setSubmitAssignment(assignment)}
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Submit
                    </Button>
                    <Button size="sm" variant="outline" className="border-gray-200" onClick={() => setViewAssignment(assignment)}>
                      View Details
                    </Button>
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
            <CardTitle className="text-lg font-semibold flex items-center space-x-2">
              <Clock className="w-5 h-5 text-yellow-500" />
              <span>Submitted (Under Review)</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {submittedAssignments.map((assignment) => (
                <div key={assignment.id} className="p-4 rounded-lg bg-gray-50 border border-gray-100">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800">{assignment.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{assignment.description}</p>
                      <div className="flex flex-wrap items-center gap-4 mt-2">
                        <Badge variant="outline" className="bg-white">{assignment.subject}</Badge>
                        <span className="text-xs font-medium text-gray-500">Submitted: {assignment.submittedDate}</span>
                        <span className="text-xs font-medium text-gray-500">Max Marks: {assignment.marks}</span>
                      </div>
                    </div>
                    <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100 uppercase text-[10px]">Under Review</Badge>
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
            <CardTitle className="text-lg font-semibold flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span>Graded Assignments</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {gradedAssignments.map((assignment) => (
                <div key={assignment.id} className="p-4 rounded-lg bg-gray-50 border border-gray-100">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800">{assignment.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{assignment.description}</p>
                      <div className="flex flex-wrap items-center gap-4 mt-2">
                        <Badge variant="outline" className="bg-white">{assignment.subject}</Badge>
                        <span className="text-xs font-bold text-indigo-600">
                          Score: {assignment.scoredMarks}/{assignment.marks}
                        </span>
                        <span className="text-xs font-medium text-gray-500">
                          {((assignment.scoredMarks / assignment.marks) * 100).toFixed(1)}%
                        </span>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100 uppercase text-[10px]">Graded</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* View Details Modal */}
      {viewAssignment && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-800">Assignment Details</h3>
              <button onClick={() => setViewAssignment(null)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Title</p>
                <p className="text-gray-800 font-medium">{viewAssignment.title}</p>
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Subject</p>
                <p className="text-gray-800 font-medium">{viewAssignment.subject}</p>
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Description</p>
                <p className="text-gray-700 text-sm">{viewAssignment.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Due Date</p>
                  <p className="text-gray-800 font-medium">{viewAssignment.dueDate}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Max Marks</p>
                  <p className="text-gray-800 font-medium">{viewAssignment.marks}</p>
                </div>
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Status</p>
                <Badge variant="destructive" className="uppercase text-[10px]">Pending</Badge>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <Button variant="outline" className="flex-1 border-gray-200" onClick={() => setViewAssignment(null)}>Close</Button>
              <Button
                className="flex-1 bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-700 hover:to-teal-700 text-white"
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
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-800">Submit Assignment</h3>
              <button onClick={() => setSubmitAssignment(null)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-gray-600 mb-4">Submitting: <span className="font-bold text-gray-800">{submitAssignment.title}</span></p>
            
            <label className="border-2 border-dashed border-indigo-100 rounded-xl p-6 text-center mb-4 cursor-pointer hover:border-indigo-300 hover:bg-indigo-50/30 transition-all block">
              <input
                type="file"
                accept=".pdf,.doc,.docx,.zip"
                className="hidden"
                onChange={handleFileChange}
              />
              <Upload className="w-8 h-8 text-indigo-400 mx-auto mb-2" />
              {selectedFile ? (
                <>
                  <p className="text-sm text-indigo-700 font-bold">{selectedFile.name}</p>
                  <p className="text-xs text-gray-400 mt-1">{(selectedFile.size / 1024).toFixed(1)} KB</p>
                </>
              ) : (
                <>
                  <p className="text-sm text-gray-600 font-medium">Click to upload file</p>
                  <p className="text-xs text-gray-400 mt-1">PDF, DOC, ZIP up to 10MB</p>
                </>
              )}
            </label>

            <textarea
              placeholder="Add a note to your submission (optional)..."
              value={submitNote}
              onChange={e => setSubmitNote(e.target.value)}
              className="w-full border border-gray-200 rounded-lg p-3 text-sm text-gray-700 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400"
              rows={3}
            />

            <div className="flex gap-3 mt-4">
              <Button variant="outline" className="flex-1 border-gray-200" onClick={() => setSubmitAssignment(null)}>Cancel</Button>
              <Button
                className="flex-1 bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-700 hover:to-teal-700 text-white shadow-sm"
                onClick={handleSubmit}
                disabled={!selectedFile}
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