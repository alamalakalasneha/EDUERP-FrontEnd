import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Progress } from "../../components/ui/progress";
import { DollarSign, TrendingUp, AlertCircle, Download, CheckCircle } from "lucide-react";

const feeStats = {
  totalExpected: 4250000,
  totalCollected: 3820000,
  totalPending: 430000,
  collectionRate: 89.9,
};

const departmentFees = [
  { department: "Computer Science", expected: 1020000, collected: 950000, pending: 70000, students: 680 },
  { department: "Electronics", expected: 780000, collected: 720000, pending: 60000, students: 520 },
  { department: "Mechanical", expected: 870000, collected: 780000, pending: 90000, students: 580 },
  { department: "Civil", expected: 675000, collected: 600000, pending: 75000, students: 450 },
  { department: "Electrical", expected: 905000, collected: 770000, pending: 135000, students: 615 },
];

const recentPayments = [
  { id: 1, student: "John Smith", studentId: "2021CS101", amount: 15000, date: "2024-08-26", method: "Online", status: "success" },
  { id: 2, student: "Jane Doe", studentId: "2021EC102", amount: 15000, date: "2024-08-26", method: "Cash", status: "success" },
  { id: 3, student: "Mike Johnson", studentId: "2021ME103", amount: 15000, date: "2024-08-25", method: "Online", status: "success" },
  { id: 4, student: "Sarah Williams", studentId: "2021CE104", amount: 15000, date: "2024-08-25", method: "Cheque", status: "pending" },
];

const pendingFees = [
  { student: "Robert Brown", studentId: "2022CS105", amount: 15000, dueDate: "2024-09-15", overdue: false },
  { student: "Emily Davis", studentId: "2022EC106", amount: 15000, dueDate: "2024-08-20", overdue: true },
  { student: "David Wilson", studentId: "2022ME107", amount: 15000, dueDate: "2024-09-10", overdue: false },
];

export function FeesManagementPage() {
  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Fees Management</h2>
        <p className="text-gray-600">Track and manage fee collection across departments</p>
      </div>

      {/* Action Bar */}
      <div className="flex justify-end mb-6">
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" className="border-gray-200">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
          <Button className="bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-700 hover:to-teal-700 text-white" size="sm">
            <DollarSign className="w-4 h-4 mr-2" />
            Record Payment
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-gray-600">Total Expected</p>
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-gray-800">₹{(feeStats.totalExpected / 100000).toFixed(1)}L</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-gray-600">Total Collected</p>
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-2xl font-bold text-gray-800">₹{(feeStats.totalCollected / 100000).toFixed(1)}L</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-gray-600">Total Pending</p>
              <AlertCircle className="w-5 h-5 text-red-600" />
            </div>
            <p className="text-2xl font-bold text-gray-800">₹{(feeStats.totalPending / 100000).toFixed(1)}L</p>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-gray-600">Collection Rate</p>
              <DollarSign className="w-5 h-5 text-teal-600" />
            </div>
            <p className="text-2xl font-bold text-gray-800">{feeStats.collectionRate}%</p>
          </CardContent>
        </Card>
      </div>

      {/* Overall Collection Progress */}
      <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm mb-6">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-semibold">Overall Collection Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">
              ₹{(feeStats.totalCollected / 100000).toFixed(1)}L collected of ₹{(feeStats.totalExpected / 100000).toFixed(1)}L
            </span>
            <span className="text-sm font-bold text-indigo-600">{feeStats.collectionRate}%</span>
          </div>
          <Progress value={feeStats.collectionRate} className="h-3" />
        </CardContent>
      </Card>

      {/* Department-wise Fee Collection */}
      <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm mb-6">
        <CardHeader>
          <CardTitle className="text-lg font-semibold flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-indigo-600" />
            <span>Department-wise Fee Collection</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {departmentFees.map((dept, index) => {
              const progress = (dept.collected / dept.expected) * 100;
              return (
                <div key={index} className="p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-indigo-100 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-bold text-gray-800">{dept.department}</h4>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="text-[10px] bg-white">{dept.students} Students</Badge>
                      <Badge 
                        variant="secondary" 
                        className={`text-[10px] uppercase ${dept.pending > 100000 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}
                      >
                        {progress.toFixed(1)}%
                      </Badge>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 mb-3 text-xs">
                    <div>
                      <p className="text-gray-400 font-medium uppercase tracking-tighter">Expected</p>
                      <p className="text-gray-800 font-bold">₹{(dept.expected / 100000).toFixed(1)}L</p>
                    </div>
                    <div>
                      <p className="text-gray-400 font-medium uppercase tracking-tighter">Collected</p>
                      <p className="text-green-600 font-bold">₹{(dept.collected / 100000).toFixed(1)}L</p>
                    </div>
                    <div>
                      <p className="text-gray-400 font-medium uppercase tracking-tighter">Pending</p>
                      <p className="text-red-500 font-bold">₹{(dept.pending / 1000).toFixed(0)}K</p>
                    </div>
                  </div>
                  <Progress value={progress} className="h-1.5" />
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Payments */}
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span>Recent Payments</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentPayments.map((payment) => (
                <div key={payment.id} className="p-3 rounded-lg bg-gray-50 border border-gray-100">
                  <div className="flex items-center justify-between mb-1">
                    <div>
                      <h4 className="text-sm font-bold text-gray-800">{payment.student}</h4>
                      <p className="text-[10px] font-mono text-gray-500 uppercase">{payment.studentId}</p>
                    </div>
                    <Badge 
                      variant={payment.status === "success" ? "secondary" : "destructive"}
                      className={`text-[10px] uppercase ${payment.status === "success" ? "bg-green-100 text-green-700" : ""}`}
                    >
                      {payment.status}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-gray-600 font-medium pt-1">
                    <span className="text-indigo-600 font-bold">₹{payment.amount.toLocaleString()}</span>
                    <span className="bg-gray-200/50 px-1.5 rounded">{payment.method}</span>
                    <span>{payment.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Fees */}
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center space-x-2">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <span>Pending Fees</span>
              <Badge variant="destructive" className="ml-auto rounded-full px-2">{pendingFees.length}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pendingFees.map((fee, index) => (
                <div 
                  key={index} 
                  className={`p-3 rounded-lg border transition-all ${fee.overdue ? 'bg-red-50 border-red-100 shadow-sm shadow-red-100' : 'bg-gray-50 border-gray-100'}`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div>
                      <h4 className="text-sm font-bold text-gray-800">{fee.student}</h4>
                      <p className="text-[10px] font-mono text-gray-500 uppercase">{fee.studentId}</p>
                    </div>
                    {fee.overdue && (
                      <Badge variant="destructive" className="text-[10px] animate-pulse uppercase">Overdue</Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-medium pt-1">
                    <span className="text-gray-800 font-bold">₹{fee.amount.toLocaleString()}</span>
                    <span className={fee.overdue ? "text-red-600" : "text-gray-500"}>Due: {fee.dueDate}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
