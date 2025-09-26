import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { 
  CheckCircle, 
  XCircle,
  Users, 
  Briefcase,
  TrendingUp,
  FileText,
  Clock,
  Download
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { mockJobs, mockStudents, mockApplications } from "@/data/mockData";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName") || "Admin User";

  const adminStats = {
    pendingJobApprovals: 5,
    totalStudents: 1247,
    activeJobs: 23,
    placementRate: 78
  };

  const pendingJobs = [
    {
      id: "1",
      title: "Software Engineer",
      company: "Google",
      postedDate: "2024-01-20",
      stipend: "₹50,000",
      type: "Full Time"
    },
    {
      id: "2", 
      title: "Data Scientist",
      company: "Microsoft",
      postedDate: "2024-01-19",
      stipend: "₹45,000",
      type: "Internship"
    },
    {
      id: "3",
      title: "Product Manager",
      company: "Amazon",
      postedDate: "2024-01-18",
      stipend: "₹40,000",
      type: "Full Time"
    }
  ];

  const pendingApplications = [
    {
      id: "1",
      studentName: "John Doe",
      jobTitle: "Frontend Developer",
      company: "TechCorp",
      submittedDate: "2024-01-20",
      status: "Pending"
    },
    {
      id: "2",
      studentName: "Jane Smith", 
      jobTitle: "Backend Developer",
      company: "StartupXYZ",
      submittedDate: "2024-01-19",
      status: "Pending"
    }
  ];

  const handleJobApproval = (jobId: string, action: 'approve' | 'reject') => {
    // TODO: Connect to real API
    console.log(`${action} job:`, jobId);
  };

  const handleApplicationApproval = (applicationId: string, action: 'approve' | 'reject') => {
    // TODO: Connect to real API
    console.log(`${action} application:`, applicationId);
    const actionText = action === 'approve' ? 'approved' : 'rejected';
    // Show toast notification here if needed
  };

  return (
    <div className="min-h-screen bg-background">
  <Navbar userRole="admin" userName={userName} />

  <div className="container mx-auto px-4 py-8">
    {/* Header */}
    <div className="mb-8">
      <h1 className="text-3xl font-bold mb-2 text-gray-900">Admin Dashboard</h1>
      <p className="text-gray-600">Manage placements, approvals, and generate insightful reports to track student success.</p>
    </div>

    {/* Stats Cards */}
    <div className="grid md:grid-cols-4 gap-6 mb-8">
      {[
        { title: "Pending Approvals", value: adminStats.pendingJobApprovals, icon: Clock, color: "text-yellow-500" },
        { title: "Total Students", value: adminStats.totalStudents, icon: Users, color: "text-indigo-500" },
        { title: "Active Jobs", value: adminStats.activeJobs, icon: Briefcase, color: "text-green-500" },
        { title: "Placement Rate", value: `${adminStats.placementRate}%`, icon: TrendingUp, color: "text-purple-500" }
      ].map((stat, idx) => (
        <Card key={idx} className="shadow-lg rounded-xl border border-gray-200 hover:shadow-2xl transition-all">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <stat.icon className={`h-8 w-8 ${stat.color}`} />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>

    <div className="grid lg:grid-cols-3 gap-8">
      {/* Main Content */}
      <div className="lg:col-span-2 space-y-8">
        {/* Pending Job Approvals */}
        <Card className="shadow-lg rounded-xl border border-gray-200 hover:shadow-2xl transition-all">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-gray-800">Pending Job Approvals</CardTitle>
              <Badge variant="outline" className="text-sm">{pendingJobs.length} pending</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {pendingJobs.map((job) => (
              <div key={job.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{job.title}</h4>
                  <p className="text-sm text-gray-500">{job.company}</p>
                  <div className="flex items-center space-x-4 mt-2 text-xs text-gray-400">
                    <span>Posted {job.postedDate}</span>
                    <span>{job.stipend}</span>
                    <Badge variant="outline" className="text-xs">{job.type}</Badge>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" className="text-green-600 hover:text-green-700" onClick={() => handleJobApproval(job.id, 'approve')}>
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Approve
                  </Button>
                  <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700" onClick={() => handleJobApproval(job.id, 'reject')}>
                    <XCircle className="h-4 w-4 mr-1" />
                    Reject
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Student Application Approvals */}
        <Card className="shadow-lg rounded-xl border border-gray-200 hover:shadow-2xl transition-all">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-gray-800">Student Application Approvals</CardTitle>
              <Badge variant="outline" className="text-sm">{pendingApplications.length} pending</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {pendingApplications.map((application) => (
              <div key={application.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex-1 flex items-center space-x-3">
                  <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-semibold">
                    {application.studentName.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{application.studentName}</h4>
                    <p className="text-sm text-gray-500">{application.jobTitle} at {application.company}</p>
                    <p className="text-xs text-gray-400">Submitted {application.submittedDate}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" className="text-green-600 hover:text-green-700" onClick={() => handleApplicationApproval(application.id, 'approve')}>
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Approve
                  </Button>
                  <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700" onClick={() => handleApplicationApproval(application.id, 'reject')}>
                    <XCircle className="h-4 w-4 mr-1" />
                    Reject
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Placement Analytics */}
        <Card className="shadow-lg rounded-xl border border-gray-200 hover:shadow-2xl transition-all">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-800">Placement Analytics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                <p className="text-2xl font-bold text-green-600">156</p>
                <p className="text-sm text-gray-500">Students Placed</p>
              </div>
              <div className="text-center p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                <p className="text-2xl font-bold text-green-600">₹8.5L</p>
                <p className="text-sm text-gray-500">Average Package</p>
              </div>
              <div className="text-center p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                <p className="text-2xl font-bold text-green-600">42</p>
                <p className="text-sm text-gray-500">Partner Companies</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        {/* Quick Actions */}
        <Card className="shadow-lg rounded-xl border border-gray-200 hover:shadow-2xl transition-all">
          <CardHeader>
            <CardTitle className="text-gray-800">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {[
              { icon: FileText, label: "Review Applications" },
              { icon: Users, label: "Manage Students" },
              { icon: Briefcase, label: "Approve Jobs" },
              { icon: TrendingUp, label: "View Reports" },
            ].map((action, idx) => (
              <Button key={idx} variant="outline" size="sm" className="w-full justify-start hover:bg-gray-50">
                <action.icon className="h-4 w-4 mr-2 text-primary" />
                {action.label}
              </Button>
            ))}
          </CardContent>
        </Card>

        {/* Export Reports */}
        <Card className="shadow-lg rounded-xl border border-gray-200 hover:shadow-2xl transition-all">
          <CardHeader>
            <CardTitle className="text-gray-800">Export Reports</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {["Student Placement Report", "Company Statistics", "Application Analytics"].map((report, idx) => (
              <Button key={idx} variant="outline" size="sm" className="w-full justify-start hover:bg-gray-50">
                <Download className="h-4 w-4 mr-2 text-primary" />
                {report}
              </Button>
            ))}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="shadow-lg rounded-xl border border-gray-200 hover:shadow-2xl transition-all">
          <CardHeader>
            <CardTitle className="text-gray-800">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {[
              { icon: CheckCircle, text: "Approved Google job posting", color: "text-green-500" },
              { icon: Users, text: "New student registration", color: "text-blue-500" },
              { icon: FileText, text: "Generated monthly report", color: "text-purple-500" },
              { icon: Briefcase, text: "Microsoft posted new role", color: "text-orange-500" },
            ].map((activity, idx) => (
              <div key={idx} className="flex items-center space-x-2">
                <activity.icon className={`h-4 w-4 ${activity.color}`} />
                <span>{activity.text}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
</div>

  );
};

export default AdminDashboard;