import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { GraduationCap, Mail, Lock, Users, ShieldCheck, RefreshCw } from "lucide-react";

function generateCaptcha() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  const text = Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  return { question: text, answer: text };
}

export function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  const [captcha, setCaptcha] = useState(generateCaptcha());
  const [captchaError, setCaptchaError] = useState(false);

  // MFA step
  const [step, setStep] = useState("login");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [mfaError, setMfaError] = useState(false);

  const navigate = useNavigate();

  const refreshCaptcha = () => {
    setCaptcha(generateCaptcha());
    setCaptchaInput("");
    setCaptchaError(false);
  };

  const handleOtpChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;
    const updated = [...otp];
    updated[index] = value;
    setOtp(updated);
    if (value && index < 5) {
      document.getElementById(`mfa-${index + 1}`)?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`mfa-${index - 1}`)?.focus();
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (captchaInput.trim().toLowerCase() !== captcha.answer.toLowerCase()) {
      setCaptchaError(true);
      refreshCaptcha();
      return;
    }
    setCaptchaError(false);
    // Proceed to MFA
    setStep("mfa");
  };

  const handleMfaVerify = () => {
    const code = otp.join("");
    // Demo: accept any 6-digit code
    if (code.length < 6) {
      setMfaError(true);
      return;
    }
    setMfaError(false);
    if (role === "admin") navigate("/admin");
    else if (role === "faculty") navigate("/faculty");
    else navigate("/student");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-indigo-50 flex">
      {/* Left Side */}
      <div className="hidden lg:flex flex-1 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-teal-500/10"></div>
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1590579491624-f98f36d4c763?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwY29sbGVnZSUyMGNhbXB1c3xlbnwxfHx8fDE3NTYxMjI4NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Students studying in college"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent"></div>
        <div className="absolute bottom-8 left-8 text-white">
          <h2 className="text-3xl font-bold mb-2">Welcome to College ERP</h2>
          <p className="text-lg opacity-90">Your gateway to academic excellence</p>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex-1 flex items-center justify-center p-4 lg:p-8">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-teal-600 rounded-xl flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">College ERP</h1>
                <p className="text-sm text-gray-600 font-medium">Management System</p>
              </div>
            </div>
          </div>

          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            {step === "login" && (
              <>
                <CardHeader className="text-center pb-4">
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">Sign In</h2>
                  <p className="text-gray-600">Enter your credentials to access your account</p>
                </CardHeader>
                <CardContent className="space-y-5">
                  <form onSubmit={handleLogin} className="space-y-4">
                    {/* Email */}
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="student@college.edu"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    {/* Password */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="password">Password</Label>
                        <button
                          type="button"
                          onClick={() => navigate("/forgot-password")}
                          className="text-xs text-blue-600 hover:underline font-medium"
                        >
                          Forgot Password?
                        </button>
                      </div>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                          id="password"
                          type="password"
                          placeholder="Enter your password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    {/* Role */}
                    <div className="space-y-2">
                      <Label>Role</Label>
                      <div className="relative">
                        <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 z-10" />
                        <Select value={role} onValueChange={setRole} required>
                          <SelectTrigger className="pl-10">
                            <SelectValue placeholder="Select your role" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="student">Student</SelectItem>
                            <SelectItem value="faculty">Faculty</SelectItem>
                            <SelectItem value="admin">Admin</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* CAPTCHA */}
                    <div className="space-y-2">
                      <Label>Security Check</Label>
                      <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                        <div 
                          className="flex-1 text-center font-mono text-xl text-gray-800 bg-gradient-to-r from-indigo-100 to-teal-100 rounded-md py-2 px-4 select-none tracking-[0.4em] italic font-bold" 
                          style={{ textShadow: "1px 1px 2px rgba(99,102,241,0.3)", letterSpacing: "0.4em" }}
                        >
                          {captcha.question}
                        </div>
                        <button
                          type="button"
                          onClick={refreshCaptcha}
                          className="text-gray-500 hover:text-indigo-600 transition-colors"
                          title="Refresh CAPTCHA"
                        >
                          <RefreshCw className="w-5 h-5" />
                        </button>
                      </div>
                      <Input
                        placeholder="Type the characters above"
                        value={captchaInput}
                        onChange={(e) => { setCaptchaInput(e.target.value); setCaptchaError(false); }}
                        className={captchaError ? "border-red-400 focus:border-red-400" : ""}
                      />
                      {captchaError && (
                        <p className="text-xs text-red-500">Incorrect answer. A new challenge has been generated.</p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 py-3"
                    >
                      Sign In
                    </Button>
                  </form>

                  <div className="text-center pt-2 border-t border-gray-100">
                    <span className="text-gray-600 text-sm">Don't have an account? </span>
                    <button
                      onClick={() => navigate("/create-account")}
                      className="text-sm text-teal-600 hover:underline font-medium"
                    >
                      Create Account
                    </button>
                  </div>
                </CardContent>
              </>
            )}

            {step === "mfa" && (
              <>
                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-teal-500 rounded-full flex items-center justify-center">
                      <ShieldCheck className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">Two-Factor Authentication</h2>
                  <p className="text-gray-600 text-sm">
                    A 6-digit verification code has been sent to <span className="font-bold text-gray-800">{email}</span>
                  </p>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="space-y-2">
                    <Label>Enter Verification Code</Label>
                    <div className="flex justify-between gap-2">
                      {otp.map((digit, i) => (
                        <Input
                          key={i}
                          id={`mfa-${i}`}
                          value={digit}
                          onChange={(e) => handleOtpChange(i, e.target.value)}
                          onKeyDown={(e) => handleOtpKeyDown(i, e)}
                          maxLength={1}
                          className={`w-12 h-12 text-center text-lg ${mfaError ? "border-red-400" : ""}`}
                        />
                      ))}
                    </div>
                    {mfaError && (
                      <p className="text-xs text-red-500 text-center">Please enter all 6 digits.</p>
                    )}
                    <p className="text-xs text-gray-500 text-center">
                      Didn't receive the code?{" "}
                      <button
                        className="text-blue-600 hover:underline font-medium"
                        onClick={() => setOtp(["", "", "", "", "", ""])}
                      >
                        Resend Code
                      </button>
                    </p>
                  </div>

                  <Button
                    className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
                    onClick={handleMfaVerify}
                  >
                    Verify & Sign In
                  </Button>

                  <Button
                    variant="ghost"
                    className="w-full text-gray-600"
                    onClick={() => { setStep("login"); setOtp(["", "", "", "", "", ""]); }}
                  >
                    ← Back to Login
                  </Button>

                  <p className="text-xs text-center text-gray-400">
                    For demo purposes, enter any 6 digits to proceed.
                  </p>
                </CardContent>
              </>
            )}
          </Card>

          <div className="text-center mt-6 text-sm text-gray-500">
            <p>© 2026 College ERP. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
