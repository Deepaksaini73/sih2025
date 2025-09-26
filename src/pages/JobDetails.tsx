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
  Building,
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Share2,
  ExternalLink,
  CheckCircle,
  Star,
  Globe,
  Mail,
  Phone
} from "lucide-react";
import Navbar from "@/components/Navbar";

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isSaved, setIsSaved] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);

  const userRole = localStorage.getItem("userRole") as "student" | "company" | "admin" | null;
  const userName = localStorage.getItem("userName");

  // Mock job data
  const job = {
    id: "1",
    title: "Senior Frontend Developer",
    company: "TechCorp Innovation",
    location: "San Francisco, CA",
    type: "Full-time",
    workMode: "Hybrid",
    stipend: "$120,000 - $150,000",
    postedDate: "2 days ago",
    description: "We are looking for a passionate Senior Frontend Developer to join our dynamic team. You will be responsible for building the next generation of user interfaces using modern web technologies.",
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "GraphQL", "Node.js"],
    requirements: [
      "Bachelor's degree in Computer Science or related field",
      "5+ years of experience in frontend development",
      "Expert knowledge of React and modern JavaScript/TypeScript",
      "Experience with state management libraries (Redux, Zustand)",
      "Strong understanding of responsive design principles",
      "Experience with version control systems (Git)"
    ],
    responsibilities: [
      "Develop and maintain high-quality web applications using React",
      "Collaborate with designers to implement pixel-perfect user interfaces",
      "Optimize applications for maximum speed and scalability",
      "Write clean, maintainable, and well-documented code",
      "Mentor junior developers and participate in code reviews",
      "Stay up-to-date with emerging technologies and industry trends"
    ]
  };

  const handleApply = () => {
    if (userRole === "student") {
      setHasApplied(true);
    } else {
      navigate("/login");
    }
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
  };

  const getCompanyInitials = (companyName: string) => {
    return companyName
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 relative overflow-hidden">
      {/* Background decorations matching your other pages */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-teal-400/10 rounded-full blur-3xl"></div>
      
      <Navbar userRole={userRole} userName={userName} />

      {/* Header with matching gradient */}
      <div className="bg-gradient-to-r from-primary via-teal-600 to-teal-700 text-white relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-teal-600/20 backdrop-blur-3xl"></div>
        
        <div className="container mx-auto px-4 py-8 relative">
          <Button 
            variant="ghost" 
            onClick={() => navigate("/jobs")}
            className="text-white hover:bg-white/20 mb-6 transition-all duration-300 backdrop-blur-sm"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Jobs
          </Button>

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-center space-x-6">
              <div className="relative group">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
                  {getCompanyInitials(job.company)}
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                  <CheckCircle className="h-5 w-5 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-3xl lg:text-4xl font-bold mb-2 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                  {job.title}
                </h1>
                <p className="text-xl text-blue-100 mb-3">{job.company}</p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-blue-100">
                  <div className="flex items-center bg-white/10 rounded-full px-3 py-1 backdrop-blur-sm">
                    <MapPin className="h-4 w-4 mr-2" />
                    {job.location}
                  </div>
                  <div className="flex items-center bg-white/10 rounded-full px-3 py-1 backdrop-blur-sm">
                    <Clock className="h-4 w-4 mr-2" />
                    Posted {job.postedDate}
                  </div>
                  <div className="flex items-center bg-white/10 rounded-full px-3 py-1 backdrop-blur-sm">
                    <Users className="h-4 w-4 mr-2" />
                    45+ applicants
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={handleShare}
                className="text-white hover:bg-white/20 transition-all duration-300 backdrop-blur-sm"
              >
                <Share2 className="h-5 w-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={handleSave}
                className="text-white hover:bg-white/20 transition-all duration-300 backdrop-blur-sm"
              >
                {isSaved ? <BookmarkCheck className="h-5 w-5" /> : <Bookmark className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mt-6">
            <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30 px-4 py-2 text-sm backdrop-blur-sm">
              {job.type}
            </Badge>
            <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30 px-4 py-2 text-sm backdrop-blur-sm">
              {job.workMode}
            </Badge>
            <Badge className="bg-emerald-500 text-white border-emerald-400 hover:bg-emerald-600 px-4 py-2 text-sm">
              <DollarSign className="h-4 w-4 mr-1" />
              {job.stipend}
            </Badge>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 relative">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job Description Card */}
            <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-xl hover:shadow-3xl transition-all duration-500">
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold text-gray-800 flex items-center">
                  <div className="w-8 h-8 bg-gradient-to-br from-primary to-teal-600 rounded-lg flex items-center justify-center mr-3">
                    <Briefcase className="h-4 w-4 text-white" />
                  </div>
                  Job Description
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-gradient-to-r from-primary/5 to-teal-50/50 p-6 rounded-xl border border-primary/10">
                  <p className="text-gray-700 leading-relaxed text-base">
                    {job.description}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Requirements Card */}
            <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-xl hover:shadow-3xl transition-all duration-500">
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold text-gray-800 flex items-center">
                  <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center mr-3">
                    <CheckCircle className="h-4 w-4 text-white" />
                  </div>
                  Requirements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-gradient-to-r from-emerald-50/50 to-teal-50/50 p-6 rounded-xl border border-emerald-100">
                  <ul className="space-y-3">
                    {job.requirements.map((requirement, index) => (
                      <li key={index} className="flex items-start group">
                        <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center mt-0.5 mr-3 group-hover:bg-emerald-500 transition-colors duration-200">
                          <CheckCircle className="h-3 w-3 text-emerald-600 group-hover:text-white transition-colors duration-200" />
                        </div>
                        <span className="text-gray-700 leading-relaxed group-hover:text-gray-900 transition-colors duration-200">{requirement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Responsibilities Card */}
            <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-xl hover:shadow-3xl transition-all duration-500">
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold text-gray-800 flex items-center">
                  <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center mr-3">
                    <Star className="h-4 w-4 text-white" />
                  </div>
                  Responsibilities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-gradient-to-r from-orange-50/50 to-red-50/50 p-6 rounded-xl border border-orange-100">
                  <ul className="space-y-3">
                    {job.responsibilities.map((responsibility, index) => (
                      <li key={index} className="flex items-start group">
                        <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center mt-0.5 mr-3 group-hover:bg-orange-500 transition-colors duration-200">
                          <Star className="h-3 w-3 text-orange-600 group-hover:text-white transition-colors duration-200" />
                        </div>
                        <span className="text-gray-700 leading-relaxed group-hover:text-gray-900 transition-colors duration-200">{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Skills Card */}
            <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-xl hover:shadow-3xl transition-all duration-500">
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold text-gray-800 flex items-center">
                  <div className="w-8 h-8 bg-gradient-to-br from-primary to-teal-600 rounded-lg flex items-center justify-center mr-3">
                    <Building className="h-4 w-4 text-white" />
                  </div>
                  Required Skills
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-gradient-to-r from-primary/5 to-teal-50/50 p-6 rounded-xl border border-primary/10">
                  <div className="flex flex-wrap gap-3">
                    {job.skills.map((skill, index) => (
                      <Badge 
                        key={index} 
                        variant="outline"
                        className="px-4 py-2 text-sm bg-primary/5 text-primary border-primary/20 hover:bg-primary/10 hover:border-primary/40 hover:scale-105 transition-all duration-300 cursor-pointer font-medium"
                      >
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
            <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-xl hover:shadow-3xl transition-all duration-500 sticky top-8">
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-xl font-bold bg-gradient-to-r from-primary to-teal-600 bg-clip-text text-transparent">
                  Ready to Apply?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button 
                  onClick={handleApply}
                  disabled={hasApplied || userRole !== "student"}
                  className={`w-full h-14 font-semibold text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 ${
                    hasApplied 
                      ? 'bg-green-500 hover:bg-green-600 text-white cursor-default' 
                      : 'bg-gradient-to-r from-primary to-teal-600 hover:from-primary/90 hover:to-teal-500 text-white hover:shadow-primary/30'
                  }`}
                >
                  {hasApplied ? (
                    <>
                      <CheckCircle className="h-5 w-5 mr-2" />
                      Application Submitted
                    </>
                  ) : (
                    "Apply Now"
                  )}
                </Button>

                {userRole !== "student" && (
                  <div className="text-center p-4 bg-primary/5 rounded-xl border border-primary/20">
                    <p className="text-sm text-primary">
                      Please <button type="button" onClick={() => navigate("/login")} className="text-primary hover:underline font-semibold">sign in</button> as a student to apply
                    </p>
                  </div>
                )}
                
                {hasApplied && (
                  <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-green-800 mb-1">
                          Application Successful!
                        </p>
                        <p className="text-sm text-green-700">
                          Your application has been submitted. The company will review your profile and contact you soon.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Job Stats Card */}
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-xl hover:shadow-2xl transition-all duration-500">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-gray-800 flex items-center">
                  <div className="w-6 h-6 bg-gradient-to-br from-primary to-teal-600 rounded-lg flex items-center justify-center mr-2">
                    <Building className="h-3 w-3 text-white" />
                  </div>
                  Job Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-primary/10 rounded-lg border border-primary/20">
                    <div className="text-2xl font-bold text-primary">45+</div>
                    <div className="text-xs text-gray-600">Applicants</div>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded-lg border border-green-200">
                    <div className="text-2xl font-bold text-green-600">2</div>
                    <div className="text-xs text-gray-600">Days Left</div>
                  </div>
                </div>
                
                <Separator className="my-4" />
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-gradient-to-r from-gray-50/50 to-gray-100/50 rounded-lg border border-gray-200/50">
                    <span className="text-gray-600">Job Type</span>
                    <Badge className="bg-primary/10 text-primary border border-primary/20">
                      {job.type}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gradient-to-r from-gray-50/50 to-gray-100/50 rounded-lg border border-gray-200/50">
                    <span className="text-gray-600">Work Mode</span>
                    <Badge className="bg-teal-100 text-teal-800 border border-teal-200">
                      {job.workMode}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gradient-to-r from-gray-50/50 to-gray-100/50 rounded-lg border border-gray-200/50">
                    <span className="text-gray-600">Salary Range</span>
                    <span className="font-semibold text-green-600">{job.stipend}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gradient-to-r from-gray-50/50 to-gray-100/50 rounded-lg border border-gray-200/50">
                    <span className="text-gray-600">Posted</span>
                    <span className="font-medium">{job.postedDate}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Company Card */}
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-xl hover:shadow-2xl transition-all duration-500">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-teal-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl mx-auto mb-4 shadow-lg hover:scale-110 transition-transform duration-300">
                  {getCompanyInitials(job.company)}
                </div>
                <CardTitle className="text-lg font-bold text-gray-800">
                  {job.company}
                </CardTitle>
                <p className="text-sm text-gray-600">Technology Innovation Company</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="p-3 bg-gradient-to-r from-gray-50/50 to-gray-100/50 rounded-lg border border-gray-200/50">
                    <span className="text-gray-500 block">Industry</span>
                    <span className="font-medium">Technology</span>
                  </div>
                  <div className="p-3 bg-gradient-to-r from-gray-50/50 to-gray-100/50 rounded-lg border border-gray-200/50">
                    <span className="text-gray-500 block">Size</span>
                    <span className="font-medium">500-1000</span>
                  </div>
                  <div className="p-3 bg-gradient-to-r from-gray-50/50 to-gray-100/50 rounded-lg border border-gray-200/50">
                    <span className="text-gray-500 block">Founded</span>
                    <span className="font-medium">2015</span>
                  </div>
                  <div className="p-3 bg-gradient-to-r from-gray-50/50 to-gray-100/50 rounded-lg border border-gray-200/50">
                    <span className="text-gray-500 block">Rating</span>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="font-medium ml-1">4.8</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" className="flex-1 hover:bg-primary/5 hover:border-primary hover:text-primary transition-all duration-300">
                    <Globe className="h-4 w-4 mr-1" />
                    Website
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 hover:bg-primary/5 hover:border-primary hover:text-primary transition-all duration-300">
                    <ExternalLink className="h-4 w-4 mr-1" />
                    Profile
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Contact Card */}
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-xl hover:shadow-2xl transition-all duration-500">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-gray-800 flex items-center">
                  <div className="w-6 h-6 bg-gradient-to-br from-primary to-teal-600 rounded-lg flex items-center justify-center mr-2">
                    <Mail className="h-3 w-3 text-white" />
                  </div>
                  Contact Recruiter
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-teal-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">JS</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Jane Smith</p>
                    <p className="text-sm text-gray-600">Senior Recruiter</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" className="flex-1 hover:bg-primary/5 hover:border-primary hover:text-primary transition-all duration-300">
                    <Mail className="h-4 w-4 mr-1" />
                    Email
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 hover:bg-primary/5 hover:border-primary hover:text-primary transition-all duration-300">
                    <Phone className="h-4 w-4 mr-1" />
                    Call
                  </Button>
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