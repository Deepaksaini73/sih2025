import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { 
  Briefcase, 
  Users, 
  TrendingUp, 
  Building,
  Plus,
  Eye,
  Edit,
  Calendar
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { mockJobs, mockStudents } from "@/data/mockData";

const CompanyDashboard = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName") || "TechCorp Inc.";

  const companyStats = {
    jobsPosted: 8,
    activeJobs: 5,
    totalApplications: 142,
    interviewsScheduled: 23
  };

  const recentApplications = [
    {
      id: "1",
      studentName: "John Doe",
      position: "Frontend Developer",
      appliedDate: "2024-01-20",
      status: "New",
      gpa: "8.5",
      skills: ["React", "TypeScript", "Node.js"]
    },
    {
      id: "2", 
      studentName: "Jane Smith",
      position: "Backend Developer",
      appliedDate: "2024-01-19",
      status: "Shortlisted",
      gpa: "9.2",
      skills: ["Java", "Spring Boot", "AWS"]
    },
    {
      id: "3",
      studentName: "Alex Johnson",
      position: "Full Stack Developer", 
      appliedDate: "2024-01-18",
      status: "Interview",
      gpa: "8.8",
      skills: ["React", "Python", "Django"]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "New": return "bg-blue-100 text-blue-800";
      case "Shortlisted": return "bg-yellow-100 text-yellow-800";
      case "Interview": return "bg-purple-100 text-purple-800";
      case "Hired": return "bg-green-100 text-green-800";
      case "Rejected": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
  <Navbar userRole="company" userName={userName} />

  <div className="container mx-auto px-4 py-10">
    {/* Header */}
    <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-1">Company Dashboard</h1>
        <p className="text-gray-500">Manage your job postings and applications</p>
      </div>
      <Button
        onClick={() => navigate("/company/post-job")}
        className="mt-4 md:mt-0 flex items-center bg-primary text-white hover:bg-primary/90"
      >
        <Plus className="h-4 w-4 mr-2" /> Post New Job
      </Button>
    </div>

    {/* Stats Cards */}
    <div className="grid md:grid-cols-4 gap-6 mb-10">
      {[
        { label: "Jobs Posted", value: companyStats.jobsPosted, icon: <Briefcase className="h-8 w-8 text-primary" /> },
        { label: "Active Jobs", value: companyStats.activeJobs, icon: <TrendingUp className="h-8 w-8 text-primary" /> },
        { label: "Total Applications", value: companyStats.totalApplications, icon: <Users className="h-8 w-8 text-primary" /> },
        { label: "Interviews", value: companyStats.interviewsScheduled, icon: <Calendar className="h-8 w-8 text-primary" /> },
      ].map((stat, idx) => (
        <Card key={idx} className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
            {stat.icon}
          </div>
        </Card>
      ))}
    </div>

    <div className="grid lg:grid-cols-3 gap-8">
      {/* Main Section */}
      <div className="lg:col-span-2 space-y-8">
        {/* Job Postings */}
        <Card className="bg-white shadow-lg rounded-xl">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>My Job Postings</CardTitle>
              <Button variant="outline" onClick={() => navigate("/company/jobs")}>
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockJobs.slice(0, 3).map((job) => (
              <div key={job.id} className="flex items-center justify-between p-4 border rounded-lg hover:shadow-sm transition-shadow">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{job.title}</h4>
                  <p className="text-sm text-gray-500">{job.location} • {job.type}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                    <span>Posted {job.postedDate}</span>
                    <span>{job.applications || 25} Applications</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm"><Eye className="h-4 w-4 mr-1" /> View</Button>
                  <Button variant="outline" size="sm"><Edit className="h-4 w-4 mr-1" /> Edit</Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Applications */}
        <Card className="bg-white shadow-lg rounded-xl">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Applications</CardTitle>
              <Button variant="outline" onClick={() => navigate("/company/applicants")}>
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentApplications.map((app) => (
              <div key={app.id} className="flex items-center justify-between p-4 border rounded-lg hover:shadow-sm transition-shadow">
                <div className="flex-1 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                    {app.studentName.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{app.studentName}</h4>
                    <p className="text-sm text-gray-500">{app.position}</p>
                    <div className="flex items-center gap-2 mt-1 text-xs text-gray-400">
                      <span>GPA: {app.gpa}</span>
                      <span>•</span>
                      <span>Applied {app.appliedDate}</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {app.skills.slice(0, 3).map((skill, i) => (
                        <Badge key={i} variant="outline" className="text-xs">{skill}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <Badge className={getStatusColor(app.status)}>{app.status}</Badge>
                  <Button variant="outline" size="sm" onClick={() => navigate("/company/applicants")}>
                    Review
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        {/* Company Profile */}
        <Card className="bg-white shadow-lg rounded-xl">
          <CardHeader>
            <CardTitle className="flex items-center"><Building className="h-5 w-5 mr-2" /> Company Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg mx-auto flex items-center justify-center text-white text-xl font-bold mb-2">
                TC
              </div>
              <h3 className="font-semibold text-gray-900">{userName}</h3>
              <p className="text-sm text-gray-500">Technology Company</p>
            </div>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between"><span className="text-gray-400">Industry:</span> Technology</div>
              <div className="flex justify-between"><span className="text-gray-400">Founded:</span> 2020</div>
              <div className="flex justify-between"><span className="text-gray-400">Employees:</span> 50-200</div>
            </div>
            <Button variant="outline" size="sm" className="w-full mt-2">Edit Profile</Button>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-white shadow-lg rounded-xl">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {[
              { label: "Post New Job", icon: <Plus className="h-4 w-4 mr-2" />, action: () => navigate("/company/post-job") },
              { label: "View Applicants", icon: <Users className="h-4 w-4 mr-2" />, action: () => navigate("/company/applicants") },
              { label: "Schedule Interviews", icon: <Calendar className="h-4 w-4 mr-2" />, action: () => {} },
              { label: "View Analytics", icon: <TrendingUp className="h-4 w-4 mr-2" />, action: () => {} },
            ].map((item, idx) => (
              <Button key={idx} variant="outline" size="sm" className="w-full justify-start" onClick={item.action}>
                {item.icon} {item.label}
              </Button>
            ))}
          </CardContent>
        </Card>

        {/* Hiring Pipeline */}
        <Card className="bg-white shadow-lg rounded-xl">
          <CardHeader>
            <CardTitle>Hiring Pipeline</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: "New Applications", count: 48 },
              { label: "Under Review", count: 23 },
              { label: "Interviews", count: 12 },
              { label: "Offers Extended", count: 5 },
            ].map((step, idx) => (
              <div key={idx} className="flex justify-between items-center text-sm">
                <span className="text-gray-500">{step.label}</span>
                <Badge variant="secondary">{step.count}</Badge>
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

export default CompanyDashboard;