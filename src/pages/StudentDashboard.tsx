import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { 
  User, 
  Briefcase, 
  Calendar, 
  Award, 
  TrendingUp, 
  Clock,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import Navbar from "@/components/Navbar";
import JobCard from "@/components/JobCard";
import ApplyJobDialog from "@/components/ApplyJobDialog";
import { mockJobs, mockApplications, mockCertificates } from "@/data/mockData";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [profileCompletion] = useState(85);
  const [applyDialogOpen, setApplyDialogOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<{title: string, company: string} | null>(null);
  const userName = localStorage.getItem("userName") || "John Doe";

  const upcomingInterviews = [
    {
      id: "1",
      company: "TechCorp",
      position: "Frontend Developer",
      date: "2024-01-25",
      time: "10:00 AM",
      type: "Technical Round"
    },
    {
      id: "2",
      company: "StartupXYZ",
      position: "Product Manager",
      date: "2024-01-27",
      time: "2:00 PM",
      type: "HR Round"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Applied": return "bg-blue-100 text-blue-800";
      case "Shortlisted": return "bg-yellow-100 text-yellow-800";
      case "Interview": return "bg-purple-100 text-purple-800";
      case "Offer": return "bg-green-100 text-green-800";
      case "Placed": return "bg-green-100 text-green-800";
      case "Rejected": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Applied": return <Clock className="h-4 w-4" />;
      case "Shortlisted": return <TrendingUp className="h-4 w-4" />;
      case "Interview": return <Calendar className="h-4 w-4" />;
      case "Offer": case "Placed": return <CheckCircle className="h-4 w-4" />;
      case "Rejected": return <AlertCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar userRole="student" userName={userName} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header / Welcome Section */}
<div className="mb-8">
  <Card className="bg-gradient-to-r from-indigo-50 to-white shadow-lg rounded-xl border border-gray-200 p-6 flex flex-col md:flex-row items-center gap-6">
    <div className="flex items-center gap-4">
      <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 text-2xl font-bold">
        {userName.charAt(0)}
      </div>
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Welcome back, {userName}!
        </h1>
        <p className="text-gray-500 mt-1 text-sm md:text-base">
          Here's a snapshot of your job search progress and achievements.
        </p>
      </div>
    </div>
    <div className="mt-4 md:mt-0 md:ml-auto flex flex-col md:flex-row gap-4 w-full md:w-auto">
      <Button variant="primary" className="flex-1 md:flex-none">
        Update Profile
      </Button>
      <Button variant="outline" className="flex-1 md:flex-none">
        View Dashboard
      </Button>
    </div>
  </Card>
</div>

{/* Stats Cards */}
<div className="grid md:grid-cols-4 gap-6 mb-8">
  <Card className="shadow-md hover:shadow-xl transition-all rounded-xl border border-gray-200 p-6">
    <CardContent className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">Profile Completion</p>
          <p className="text-2xl font-bold text-gray-800">{profileCompletion}%</p>
        </div>
        <User className="h-8 w-8 text-indigo-600" />
      </div>
      <Progress value={profileCompletion} className="rounded-full h-2" />
    </CardContent>
  </Card>

  <Card className="shadow-md hover:shadow-xl transition-all rounded-xl border border-gray-200 p-6">
    <CardContent className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">Applications</p>
        <p className="text-2xl font-bold text-gray-800">{mockApplications.length}</p>
      </div>
      <Briefcase className="h-8 w-8 text-green-500" />
    </CardContent>
  </Card>

  <Card className="shadow-md hover:shadow-xl transition-all rounded-xl border border-gray-200 p-6">
    <CardContent className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">Upcoming Interviews</p>
        <p className="text-2xl font-bold text-gray-800">{upcomingInterviews.length}</p>
      </div>
      <Calendar className="h-8 w-8 text-purple-500" />
    </CardContent>
  </Card>

  <Card className="shadow-md hover:shadow-xl transition-all rounded-xl border border-gray-200 p-6">
    <CardContent className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">Certificates</p>
        <p className="text-2xl font-bold text-gray-800">{mockCertificates.length}</p>
      </div>
      <Award className="h-8 w-8 text-yellow-500" />
    </CardContent>
  </Card>
</div>


        <div className="grid lg:grid-cols-3 gap-8">
  {/* Main Content */}
  <div className="lg:col-span-2 space-y-8">
    {/* Recommended Jobs */}
    <Card className="shadow-lg rounded-xl border border-gray-200 hover:shadow-2xl transition-all">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-800">
            Recommended For You
          </CardTitle>
          <Button variant="outline" size="sm" onClick={() => navigate("/jobs")}>
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {mockJobs.slice(0, 2).map((job) => (
          <JobCard
            key={job.id}
            job={job}
            showCompanyLogo={true}
            onApply={(jobId) => {
              const job = mockJobs.find(j => j.id === jobId);
              if (job) {
                setSelectedJob({ title: job.title, company: job.company });
                setApplyDialogOpen(true);
              }
            }}
            onSave={(jobId) => console.log("Save job:", jobId)}
          />
        ))}
      </CardContent>
    </Card>

    {/* My Applications */}
    <Card className="shadow-lg rounded-xl border border-gray-200 hover:shadow-2xl transition-all">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-800">My Applications</CardTitle>
          <Button variant="outline" size="sm" onClick={() => navigate("/student/applications")}>
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {mockApplications.map((application) => (
          <div key={application.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
            <div className="flex-1">
              <h4 className="font-medium text-gray-800">{application.jobTitle}</h4>
              <p className="text-sm text-gray-500">{application.company}</p>
              <p className="text-xs text-gray-400">Applied on {application.appliedDate}</p>
            </div>
            <div className="flex items-center space-x-2">
              <Badge className={`${getStatusColor(application.status)} transition-all`}>
                {getStatusIcon(application.status)}
                <span className="ml-1">{application.status}</span>
              </Badge>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>

    {/* Just Posted Jobs */}
    <Card className="shadow-lg rounded-xl border border-gray-200 hover:shadow-2xl transition-all">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-800">Just Posted Jobs</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {mockJobs.slice(2, 4).map((job) => (
          <JobCard
            key={job.id}
            job={job}
            showCompanyLogo={true}
            onApply={(jobId) => {
              const job = mockJobs.find(j => j.id === jobId);
              if (job) {
                setSelectedJob({ title: job.title, company: job.company });
                setApplyDialogOpen(true);
              }
            }}
            onSave={(jobId) => console.log("Save job:", jobId)}
          />
        ))}
      </CardContent>
    </Card>
  </div>

  {/* Sidebar */}
  <div className="space-y-6">
    {/* Profile Completion */}
    <Card className="shadow-lg rounded-xl border border-gray-200 hover:shadow-2xl transition-all">
      <CardHeader>
        <CardTitle className="flex items-center text-gray-800">
          <User className="h-5 w-5 mr-2 text-indigo-600" />
          Complete Your Profile
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Profile completion</span>
          <span className="font-medium text-gray-800">{profileCompletion}%</span>
        </div>
        <Progress value={profileCompletion} className="rounded-full h-2 bg-indigo-100" />
        <div className="space-y-2 text-sm">
          <div className="flex items-center text-green-600">
            <CheckCircle className="h-4 w-4 mr-2" />
            Basic information added
          </div>
          <div className="flex items-center text-green-600">
            <CheckCircle className="h-4 w-4 mr-2" />
            Resume uploaded
          </div>
          <div className="flex items-center text-gray-400">
            <AlertCircle className="h-4 w-4 mr-2" />
            Add portfolio links
          </div>
        </div>
        <Button variant="outline" size="sm" className="w-full">
          Complete Profile
        </Button>
      </CardContent>
    </Card>

    {/* Upcoming Interviews */}
    <Card className="shadow-lg rounded-xl border border-gray-200 hover:shadow-2xl transition-all">
      <CardHeader>
        <CardTitle className="flex items-center text-gray-800">
          <Calendar className="h-5 w-5 mr-2 text-purple-600" />
          Upcoming Interviews
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {upcomingInterviews.map((interview) => (
          <div key={interview.id} className="p-3 border rounded-lg hover:bg-gray-50 transition-colors">
            <h4 className="font-medium text-sm text-gray-800">{interview.position}</h4>
            <p className="text-xs text-gray-500">{interview.company}</p>
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-gray-400">{interview.date}</span>
              <Badge variant="outline" className="text-xs">{interview.type}</Badge>
            </div>
          </div>
        ))}
        <Button variant="outline" size="sm" className="w-full mt-2">
          View Calendar
        </Button>
      </CardContent>
    </Card>

    {/* Quick Actions */}
    <Card className="shadow-lg rounded-xl border border-gray-200 hover:shadow-2xl transition-all">
      <CardHeader>
        <CardTitle className="text-gray-800">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <Button variant="outline" size="sm" className="w-full justify-start">
          <Briefcase className="h-4 w-4 mr-2 text-blue-500" />
          Browse Jobs
        </Button>
        <Button variant="outline" size="sm" className="w-full justify-start">
          <Award className="h-4 w-4 mr-2 text-yellow-500" />
          View Certificates
        </Button>
        <Button variant="outline" size="sm" className="w-full justify-start">
          <User className="h-4 w-4 mr-2 text-indigo-600" />
          Update Profile
        </Button>
      </CardContent>
    </Card>
  </div>
</div>

      </div>

      {/* Apply Job Dialog */}
      {selectedJob && (
        <ApplyJobDialog
          open={applyDialogOpen}
          onOpenChange={setApplyDialogOpen}
          jobTitle={selectedJob.title}
          company={selectedJob.company}
        />
      )}
    </div>
  );
};

export default StudentDashboard;