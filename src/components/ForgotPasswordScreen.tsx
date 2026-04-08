import { useState } from "react";
import { useNavigate } from "react-router";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { GraduationCap, Mail, ArrowLeft, KeyRound, CheckCircle } from "lucide-react";

export function ForgotPasswordScreen() {
  const navigate = useNavigate();
  const [step, setStep] = useState<"email" | "otp" | "reset" | "done">("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;
    const updated = [...otp];
    updated[index] = value;
    setOtp(updated);
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-teal-600 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl text-gray-800">College ERP</h1>
              <p className="text-sm text-gray-600">Password Recovery</p>
            </div>
          </div>
        </div>

        <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center pb-4">
            {step === "done" ? (
              <div className="flex flex-col items-center space-y-2">
                <CheckCircle className="w-12 h-12 text-green-500" />
                <h2 className="text-2xl text-gray-800">Password Reset!</h2>
                <p className="text-gray-600">Your password has been updated successfully.</p>
              </div>
            ) : (
              <>
                <h2 className="text-2xl text-gray-800 mb-2">Forgot Password</h2>
                <p className="text-gray-600 text-sm">
                  {step === "email" && "Enter your registered email to receive a verification code."}
                  {step === "otp" && `We sent a 6-digit code to ${email}`}
                  {step === "reset" && "Enter your new password below."}
                </p>
              </>
            )}
          </CardHeader>

          <CardContent className="space-y-6">
            {step === "email" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@college.edu"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Button
                  className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
                  onClick={() => email && setStep("otp")}
                >
                  Send Verification Code
                </Button>
              </div>
            )}

            {step === "otp" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Enter 6-digit OTP</Label>
                  <div className="flex justify-between gap-2">
                    {otp.map((digit, i) => (
                      <Input
                        key={i}
                        id={`otp-${i}`}
                        value={digit}
                        onChange={(e) => handleOtpChange(i, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(i, e)}
                        maxLength={1}
                        className="w-12 h-12 text-center text-lg"
                      />
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 text-center">
                    Didn't receive?{" "}
                    <button className="text-blue-600 hover:underline" onClick={() => {}}>
                      Resend OTP
                    </button>
                  </p>
                </div>
                <Button
                  className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
                  onClick={() => otp.every(d => d) && setStep("reset")}
                >
                  Verify OTP
                </Button>
              </div>
            )}

            {step === "reset" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="newPassword">New Password</Label>
                  <div className="relative">
                    <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="newPassword"
                      type="password"
                      placeholder="Enter new password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <div className="relative">
                    <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="Confirm new password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  {confirmPassword && newPassword !== confirmPassword && (
                    <p className="text-xs text-red-500">Passwords do not match</p>
                  )}
                </div>
                <Button
                  className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
                  onClick={() => newPassword && newPassword === confirmPassword && setStep("done")}
                >
                  Reset Password
                </Button>
              </div>
            )}

            {step === "done" && (
              <Button
                className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
                onClick={() => navigate("/login")}
              >
                Back to Login
              </Button>
            )}

            {step !== "done" && (
              <Button
                variant="ghost"
                className="w-full text-gray-600"
                onClick={() => step === "email" ? navigate("/login") : setStep(step === "otp" ? "email" : "otp")}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {step === "email" ? "Back to Login" : "Go Back"}
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
