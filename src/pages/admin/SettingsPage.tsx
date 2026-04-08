import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Switch } from "../../components/ui/switch";
import { Separator } from "../../components/ui/separator";
import { 
  Settings, 
  Bell, 
  Shield, 
  Globe, 
  Mail,
  Database,
  Users
} from "lucide-react";

export function SettingsPage() {
  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl text-gray-800 mb-2">Settings</h2>
        <p className="text-gray-600">Manage system settings and configurations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* General Settings */}
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center space-x-2">
              <Settings className="w-5 h-5 text-indigo-600" />
              <span>General Settings</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="collegeName">College Name</Label>
              <Input id="collegeName" defaultValue="ABC College of Engineering" className="mt-2" />
            </div>
            <div>
              <Label htmlFor="collegeCode">College Code</Label>
              <Input id="collegeCode" defaultValue="ABC001" className="mt-2" />
            </div>
            <div>
              <Label htmlFor="academicYear">Current Academic Year</Label>
              <Input id="academicYear" defaultValue="2024-2025" className="mt-2" />
            </div>
            <div>
              <Label htmlFor="currentSemester">Current Semester</Label>
              <Input id="currentSemester" defaultValue="Fall 2024" className="mt-2" />
            </div>
            <Button className="w-full bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-700 hover:to-teal-700">
              Save Changes
            </Button>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center space-x-2">
              <Bell className="w-5 h-5 text-teal-600" />
              <span>Notification Settings</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-800">Email Notifications</p>
                <p className="text-xs text-gray-600">Send notifications via email</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-800">SMS Notifications</p>
                <p className="text-xs text-gray-600">Send notifications via SMS</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-800">Push Notifications</p>
                <p className="text-xs text-gray-600">Send push notifications</p>
              </div>
              <Switch />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-800">Attendance Alerts</p>
                <p className="text-xs text-gray-600">Alert for low attendance</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-800">Fee Payment Reminders</p>
                <p className="text-xs text-gray-600">Remind about pending fees</p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center space-x-2">
              <Shield className="w-5 h-5 text-purple-600" />
              <span>Security Settings</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-800">Two-Factor Authentication</p>
                <p className="text-xs text-gray-600">Add extra security layer</p>
              </div>
              <Switch />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-800">Session Timeout</p>
                <p className="text-xs text-gray-600">Auto logout after inactivity</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-800">Login Alerts</p>
                <p className="text-xs text-gray-600">Notify on new login</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div>
              <Label htmlFor="sessionDuration">Session Duration (minutes)</Label>
              <Input id="sessionDuration" type="number" defaultValue="30" className="mt-2" />
            </div>
            <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
              Update Security
            </Button>
          </CardContent>
        </Card>

        {/* Email Configuration */}
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center space-x-2">
              <Mail className="w-5 h-5 text-blue-600" />
              <span>Email Configuration</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="smtpHost">SMTP Host</Label>
              <Input id="smtpHost" defaultValue="smtp.college.edu" className="mt-2" />
            </div>
            <div>
              <Label htmlFor="smtpPort">SMTP Port</Label>
              <Input id="smtpPort" type="number" defaultValue="587" className="mt-2" />
            </div>
            <div>
              <Label htmlFor="fromEmail">From Email</Label>
              <Input id="fromEmail" type="email" defaultValue="noreply@college.edu" className="mt-2" />
            </div>
            <div>
              <Label htmlFor="fromName">From Name</Label>
              <Input id="fromName" defaultValue="College ERP System" className="mt-2" />
            </div>
            <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700">
              Save Email Settings
            </Button>
          </CardContent>
        </Card>

        {/* System Settings */}
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center space-x-2">
              <Database className="w-5 h-5 text-green-600" />
              <span>System Settings</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-800">Maintenance Mode</p>
                <p className="text-xs text-gray-600">Put system in maintenance</p>
              </div>
              <Switch />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-800">Auto Backup</p>
                <p className="text-xs text-gray-600">Automatic daily backups</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-800">Debug Mode</p>
                <p className="text-xs text-gray-600">Enable system debugging</p>
              </div>
              <Switch />
            </div>
            <Separator />
            <div>
              <Label htmlFor="backupTime">Backup Time</Label>
              <Input id="backupTime" type="time" defaultValue="02:00" className="mt-2" />
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" className="flex-1">
                Backup Now
              </Button>
              <Button variant="outline" className="flex-1">
                Clear Cache
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* User Permissions */}
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center space-x-2">
              <Users className="w-5 h-5 text-orange-600" />
              <span>User Permissions</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-800">Student Self-Registration</p>
                <p className="text-xs text-gray-600">Allow students to register</p>
              </div>
              <Switch />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-800">Faculty Course Creation</p>
                <p className="text-xs text-gray-600">Allow faculty to create courses</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-800">Student Data Export</p>
                <p className="text-xs text-gray-600">Allow students to export data</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-800">Public Course Catalog</p>
                <p className="text-xs text-gray-600">Make courses publicly visible</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Button className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700">
              Save Permissions
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
