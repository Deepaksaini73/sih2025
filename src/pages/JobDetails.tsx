import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  MapPin, 
  Clock, 
  DollarSign, 
  Users, 
  Briefcase,
  Calendar,
  Building,
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Share2
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { mockJobs } from "@/data/mockData";

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isSaved, setIsSaved] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);

  const userRole = localStorage.getItem("userRole") as "student" | "company" | "admin" | null;
  const userName = localStorage.getItem("userName");

  // Find job by ID
  const job = mockJobs.find(j => j.id === id);

  if (!job) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar userRole={userRole} userName={userName} />
        <div className="container mx-auto px-4 py-20">
          <Card>
            <CardContent className="p-12 text-center">
              <h1 className="text-2xl font-bold mb-4">Job Not Found</h1>
              <p className="text-muted-foreground mb-6">The job you're looking for doesn't exist or has been removed.</p>
              <Button onClick={() => navigate("/jobs")}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Jobs
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const handleApply = () => {
    if (userRole === "student") {
      setHasApplied(true);
      // TODO: Connect to real API
      console.log("Applied to job:", job.id);
    } else {
      navigate("/login");
    }
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
    // TODO: Connect to real API
    console.log("Saved job:", job.id);
  };

  const handleShare = () => {
    // TODO: Implement sharing functionality
    console.log("Share job:", job.id);
  };

  const getCompanyInitials = (companyName: string) => {
    return companyName
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getCompanyColor = (companyName: string) => {
    const colors = [
      'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-pink-500', 
      'bg-yellow-500', 'bg-indigo-500', 'bg-red-500', 'bg-teal-500'
    ];
    const index = companyName.length % colors.length;
    return colors[index];
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar userRole={userRole} userName={userName} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button 
          variant="outline" 
          onClick={() => navigate("/jobs")}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Jobs
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`w-16 h-16 rounded-lg flex items-center justify-center text-white font-semibold text-xl ${getCompanyColor(job.company)}`}>
                      {getCompanyInitials(job.company)}
                    </div>
                    <div>
                      <h1 className="text-2xl font-bold">{job.title}</h1>
                      <p className="text-lg text-muted-foreground">{job.company}</p>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {job.location}
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          Posted {job.postedDate}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="icon" onClick={handleShare}>
                      <Share2 className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={handleSave}>
                      {isSaved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-4">
                  <Badge variant="secondary">{job.type}</Badge>
                  <Badge variant="secondary">{job.workMode}</Badge>
                  {job.stipend && (
                    <Badge variant="outline" className="border-primary text-primary">
                      <DollarSign className="h-3 w-3 mr-1" />
                      {job.stipend}
                    </Badge>
                  )}
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Job Description */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Job Description</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {job.description} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </p>
                </div>

                <Separator />

                {/* Requirements */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Requirements</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    {job.requirements?.map((requirement, index) => (
                      <li key={index} className="flex items-start">
                        <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        {requirement}
                      </li>
                    )) || [
                      "Bachelor's degree in Computer Science or related field",
                      "3+ years of experience in software development",
                      "Strong problem-solving and analytical skills",
                      "Excellent communication and teamwork abilities"
                    ].map((requirement, index) => (
                      <li key={index} className="flex items-start">
                        <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        {requirement}
                      </li>
                    ))}
                  </ul>
                </div>

                <Separator />

                {/* Responsibilities */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Responsibilities</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    {job.responsibilities?.map((responsibility, index) => (
                      <li key={index} className="flex items-start">
                        <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        {responsibility}
                      </li>
                    )) || [
                      "Develop and maintain high-quality software applications",
                      "Collaborate with cross-functional teams to define requirements",
                      "Write clean, maintainable, and efficient code",
                      "Participate in code reviews and technical discussions"
                    ].map((responsibility, index) => (
                      <li key={index} className="flex items-start">
                        <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        {responsibility}
                      </li>
                    ))}
                  </ul>
                </div>

                <Separator />

                {/* Skills Required */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Skills Required</h3>
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill, index) => (
                      <Badge key={index} variant="outline">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Apply Card */}
            <Card>
              <CardHeader>
                <CardTitle>Apply for this position</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button 
                  onClick={handleApply}
                  disabled={hasApplied || userRole !== "student"}
                  className="w-full"
                  size="lg"
                >
                  {hasApplied ? "Application Submitted" : "Apply Now"}
                </Button>
                
                {userRole !== "student" && (
                  <p className="text-sm text-muted-foreground text-center">
                    Please <button onClick={() => navigate("/login")} className="text-primary hover:underline">sign in</button> as a student to apply
                  </p>
                )}
                
                {hasApplied && (
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-sm text-green-800">
                      Your application has been submitted successfully! The company will review your profile and get back to you.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Job Details */}
            <Card>
              <CardHeader>
                <CardTitle>Job Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Job Type</span>
                  <Badge variant="secondary">{job.type}</Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Work Mode</span>
                  <Badge variant="secondary">{job.workMode}</Badge>
                </div>
                
                {job.stipend && (
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Stipend</span>
                    <span className="font-medium">{job.stipend}</span>
                  </div>
                )}
                
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Posted</span>
                  <span className="font-medium">{job.postedDate}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Applications</span>
                  <span className="font-medium">45 candidates</span>
                </div>
              </CardContent>
            </Card>

            {/* Company Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Building className="h-5 w-5 mr-2" />
                  About {job.company}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className={`w-16 h-16 rounded-lg flex items-center justify-center text-white font-semibold text-xl ${getCompanyColor(job.company)} mx-auto`}>
                  {getCompanyInitials(job.company)}
                </div>
                
                <div className="text-center">
                  <h4 className="font-semibold">{job.company}</h4>
                  <p className="text-sm text-muted-foreground">Technology Company</p>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Industry:</span>
                    <span>Technology</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Size:</span>
                    <span>1000+ employees</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Founded:</span>
                    <span>2010</span>
                  </div>
                </div>
                
                <Button variant="outline" size="sm" className="w-full">
                  View Company Profile
                </Button>
              </CardContent>
            </Card>

            {/* Similar Jobs */}
            <Card>
              <CardHeader>
                <CardTitle>Similar Jobs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockJobs.filter(j => j.id !== job.id).slice(0, 3).map((similarJob) => (
                    <div 
                      key={similarJob.id} 
                      className="p-3 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                      onClick={() => navigate(`/jobs/${similarJob.id}`)}
                    >
                      <h4 className="font-medium text-sm">{similarJob.title}</h4>
                      <p className="text-xs text-muted-foreground">{similarJob.company}</p>
                      <div className="flex items-center justify-between mt-2">
                        <Badge variant="outline" className="text-xs">{similarJob.type}</Badge>
                        {similarJob.stipend && (
                          <span className="text-xs font-medium">{similarJob.stipend}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;