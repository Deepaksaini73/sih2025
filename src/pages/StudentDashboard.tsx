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
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {userName}!</h1>
          <p className="text-muted-foreground">Here's what's happening with your job search</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Profile Completion</p>
                  <p className="text-2xl font-bold">{profileCompletion}%</p>
                </div>
                <User className="h-8 w-8 text-primary" />
              </div>
              <Progress value={profileCompletion} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Applications</p>
                  <p className="text-2xl font-bold">{mockApplications.length}</p>
                </div>
                <Briefcase className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Interviews</p>
                  <p className="text-2xl font-bold">{upcomingInterviews.length}</p>
                </div>
                <Calendar className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Certificates</p>
                  <p className="text-2xl font-bold">{mockCertificates.length}</p>
                </div>
                <Award className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recommended Jobs */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Recommended For You</CardTitle>
                  <Button variant="outline" onClick={() => navigate("/jobs")}>
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockJobs.slice(0, 2).map((job) => (
                    <JobCard 
                      key={job.id} 
                      job={job}
                      showCompanyLogo={false}
                      onApply={(jobId) => {
                        const job = mockJobs.find(j => j.id === jobId);
                        if (job) {
                          setSelectedJob({ title: job.title, company: job.company });
                          setApplyDialogOpen(true);
                        }
                      }}
                      onSave={(jobId) => {
                        // TODO: Connect to real API
                        console.log("Save job:", jobId);
                      }}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* My Applications */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>My Applications</CardTitle>
                  <Button variant="outline" onClick={() => navigate("/student/applications")}>
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockApplications.map((application) => (
                    <div key={application.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium">{application.jobTitle}</h4>
                        <p className="text-sm text-muted-foreground">{application.company}</p>
                        <p className="text-xs text-muted-foreground">Applied on {application.appliedDate}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getStatusColor(application.status)}>
                          {getStatusIcon(application.status)}
                          <span className="ml-1">{application.status}</span>
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Just Posted Jobs */}
            <Card>
              <CardHeader>
                <CardTitle>Just Posted Jobs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockJobs.slice(2, 4).map((job) => (
                    <JobCard 
                      key={job.id} 
                      job={job}
                      showCompanyLogo={false}
                      onApply={(jobId) => {
                        const job = mockJobs.find(j => j.id === jobId);
                        if (job) {
                          setSelectedJob({ title: job.title, company: job.company });
                          setApplyDialogOpen(true);
                        }
                      }}
                      onSave={(jobId) => {
                        // TODO: Connect to real API
                        console.log("Save job:", jobId);
                      }}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Completion */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  Complete Your Profile
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span>Profile completion</span>
                    <span className="font-medium">{profileCompletion}%</span>
                  </div>
                  <Progress value={profileCompletion} />
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center text-green-600">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Basic information added
                    </div>
                    <div className="flex items-center text-green-600">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Resume uploaded
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <AlertCircle className="h-4 w-4 mr-2" />
                      Add portfolio links
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    Complete Profile
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Interviews */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  Upcoming Interviews
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingInterviews.map((interview) => (
                    <div key={interview.id} className="p-3 border rounded-lg">
                      <h4 className="font-medium text-sm">{interview.position}</h4>
                      <p className="text-xs text-muted-foreground">{interview.company}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-muted-foreground">{interview.date}</span>
                        <Badge variant="outline" className="text-xs">{interview.type}</Badge>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" size="sm" className="w-full">
                    View Calendar
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Briefcase className="h-4 w-4 mr-2" />
                  Browse Jobs
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Award className="h-4 w-4 mr-2" />
                  View Certificates
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <User className="h-4 w-4 mr-2" />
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