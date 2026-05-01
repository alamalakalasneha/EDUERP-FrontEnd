import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { DollarSign, CreditCard, CheckCircle, Clock, Download } from "lucide-react";

const feeDetails = [
  { 
    semester: "Semester 5", 
    amount: 15000, 
    dueDate: "2024-09-15", 
    status: "pending",
    breakdown: [
      { item: "Tuition Fee", amount: 10000 },
      { item: "Lab Fee", amount: 2000 },
      { item: "Library Fee", amount: 1000 },
      { item: "Development Fee", amount: 2000 },
    ]
  },
  { 
    semester: "Semester 4", 
    amount: 15000, 
    paidDate: "2024-01-10", 
    status: "paid",
    transactionId: "TXN2024010123456"
  },
  { 
    semester: "Semester 3", 
    amount: 15000, 
    paidDate: "2023-07-15", 
    status: "paid",
    transactionId: "TXN2023071512345"
  },
];

export function FeesPage() {
  const pendingFees = feeDetails.filter(f => f.status === "pending");
  const paidFees = feeDetails.filter(f => f.status === "paid");
  
  const totalPending = pendingFees.reduce((sum, f) => sum + f.amount, 0);
  const totalPaid = paidFees.reduce((sum, f) => sum + f.amount, 0);

  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Fees Management</h2>
        <p className="text-gray-600">Track and manage your fee payments</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Total Pending</p>
                <span className="text-3xl font-bold text-gray-800">₹{totalPending.toLocaleString()}</span>
              </div>
              <Clock className="w-10 h-10 text-red-500" />
            </div>
            <Badge variant="destructive" className="text-sm font-bold uppercase">
              {pendingFees.length} Payment(s) Due
            </Badge>
          </CardContent>
        </Card>

        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Total Paid</p>
                <span className="text-3xl font-bold text-gray-800">₹{totalPaid.toLocaleString()}</span>
              </div>
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <Badge className="bg-green-100 text-green-800 hover:bg-green-100 text-sm font-bold uppercase">
              {paidFees.length} Payment(s) Completed
            </Badge>
          </CardContent>
        </Card>
      </div>

      {/* Pending Fees */}
      {pendingFees.length > 0 && (
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm mb-6">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center space-x-2">
              <DollarSign className="w-5 h-5 text-red-500" />
              <span>Pending Fees</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingFees.map((fee, index) => (
                <div key={index} className="p-4 rounded-xl bg-gradient-to-r from-red-50 to-orange-50 border border-red-100 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-4 gap-2">
                    <div>
                      <h4 className="text-lg font-bold text-gray-800 mb-1">{fee.semester}</h4>
                      <p className="text-sm font-medium text-gray-500">Due Date: {fee.dueDate}</p>
                    </div>
                    <div className="sm:text-right">
                      <span className="text-2xl font-bold text-gray-800">₹{fee.amount.toLocaleString()}</span>
                      <Badge variant="destructive" className="ml-2 align-middle text-[10px] uppercase font-bold">Pending</Badge>
                    </div>
                  </div>
                  
                  {fee.breakdown && (
                    <div className="mb-4 p-4 bg-white/60 backdrop-blur-md rounded-xl border border-white/40">
                      <h5 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Fee Breakdown</h5>
                      <div className="space-y-2">
                        {fee.breakdown.map((item, i) => (
                          <div key={i} className="flex justify-between text-sm">
                            <span className="text-gray-600 font-medium">{item.item}</span>
                            <span className="text-gray-800 font-bold">₹{item.amount.toLocaleString()}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex space-x-2">
                    <Button className="flex-1 bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-700 hover:to-teal-700 text-white shadow-sm font-semibold">
                      <CreditCard className="w-4 h-4 mr-2" />
                      Pay Now
                    </Button>
                    <Button variant="outline" className="border-gray-200">View Details</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Payment History */}
      <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-lg font-bold flex items-center space-x-2">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span>Payment History</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {paidFees.map((fee, index) => (
              <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-gray-50 border border-gray-100 hover:bg-indigo-50/30 transition-colors gap-4">
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-green-100 rounded-full">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">{fee.semester}</h4>
                    <p className="text-xs font-medium text-gray-500">Paid on: {fee.paidDate}</p>
                    {fee.transactionId && (
                      <p className="text-[10px] font-mono text-gray-400 mt-1 tracking-tighter">ID: {fee.transactionId}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between sm:justify-end space-x-6">
                  <span className="text-lg font-bold text-gray-800">₹{fee.amount.toLocaleString()}</span>
                  <Button variant="outline" size="sm" className="h-8 border-gray-200 hover:bg-white">
                    <Download className="w-3.5 h-3.5 mr-2" />
                    Receipt
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}