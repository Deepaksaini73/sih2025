import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import { 
  Search, 
  Calendar, 
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Eye,
  Filter
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { mockApplications } from "@/data/mockData";

const StudentApplications = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const userName = localStorage.getItem("userName") || "John Doe";

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Applied": return "bg-blue-100 text-blue-800 hover:bg-blue-200";
      case "Shortlisted": return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200";
      case "Interview": return "bg-purple-100 text-purple-800 hover:bg-purple-200";
      case "Offer": return "bg-green-100 text-green-800 hover:bg-green-200";
      case "Placed": return "bg-green-100 text-green-800 hover:bg-green-200";
      case "Rejected": return "bg-red-100 text-red-800 hover:bg-red-200";
      default: return "bg-gray-100 text-gray-800 hover:bg-gray-200";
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

  const filteredApplications = mockApplications.filter(app => {
    const matchesSearch = app.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "all" || app.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const statusCounts = {
    all: mockApplications.length,
    applied: mockApplications.filter(app => app.status === "Applied").length,
    shortlisted: mockApplications.filter(app => app.status === "Shortlisted").length,
    interview: mockApplications.filter(app => app.status === "Interview").length,
    offer: mockApplications.filter(app => app.status === "Offer").length,
    rejected: mockApplications.filter(app => app.status === "Rejected").length,
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar userRole="student" userName={userName} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Applications</h1>
          <p className="text-muted-foreground">Track your job application progress</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-6 gap-4 mb-8">
          <Card className={`cursor-pointer transition-all hover:shadow-md ${filterStatus === "all" ? "ring-2 ring-primary" : ""}`}
                onClick={() => setFilterStatus("all")}>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-primary">{statusCounts.all}</p>
              <p className="text-sm text-muted-foreground">Total</p>
            </CardContent>
          </Card>
          <Card className={`cursor-pointer transition-all hover:shadow-md ${filterStatus === "applied" ? "ring-2 ring-primary" : ""}`}
                onClick={() => setFilterStatus("applied")}>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-blue-600">{statusCounts.applied}</p>
              <p className="text-sm text-muted-foreground">Applied</p>
            </CardContent>
          </Card>
          <Card className={`cursor-pointer transition-all hover:shadow-md ${filterStatus === "shortlisted" ? "ring-2 ring-primary" : ""}`}
                onClick={() => setFilterStatus("shortlisted")}>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-yellow-600">{statusCounts.shortlisted}</p>
              <p className="text-sm text-muted-foreground">Shortlisted</p>
            </CardContent>
          </Card>
          <Card className={`cursor-pointer transition-all hover:shadow-md ${filterStatus === "interview" ? "ring-2 ring-primary" : ""}`}
                onClick={() => setFilterStatus("interview")}>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-purple-600">{statusCounts.interview}</p>
              <p className="text-sm text-muted-foreground">Interview</p>
            </CardContent>
          </Card>
          <Card className={`cursor-pointer transition-all hover:shadow-md ${filterStatus === "offer" ? "ring-2 ring-primary" : ""}`}
                onClick={() => setFilterStatus("offer")}>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-green-600">{statusCounts.offer}</p>
              <p className="text-sm text-muted-foreground">Offers</p>
            </CardContent>
          </Card>
          <Card className={`cursor-pointer transition-all hover:shadow-md ${filterStatus === "rejected" ? "ring-2 ring-primary" : ""}`}
                onClick={() => setFilterStatus("rejected")}>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-red-600">{statusCounts.rejected}</p>
              <p className="text-sm text-muted-foreground">Rejected</p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by job title or company..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button variant="outline" className="whitespace-nowrap">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Applications List */}
        <div className="space-y-4">
          {filteredApplications.map((application) => (
            <Card key={application.id} className="hover:shadow-lg transition-all duration-200 group">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                          {application.jobTitle}
                        </h3>
                        <p className="text-muted-foreground">{application.company}</p>
                      </div>
                      <Badge className={`${getStatusColor(application.status)} transition-colors`}>
                        {getStatusIcon(application.status)}
                        <span className="ml-1">{application.status}</span>
                      </Badge>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        Applied on {application.appliedDate}
                      </div>
                      {application.interviewDate && (
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          Interview: {application.interviewDate}
                        </div>
                      )}
                      {application.feedback && (
                        <div className="flex items-center">
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Feedback available
                        </div>
                      )}
                    </div>

                    {application.feedback && (
                      <div className="mt-4 p-3 bg-muted rounded-lg">
                        <p className="text-sm"><strong>Feedback:</strong> {application.feedback}</p>
                      </div>
                    )}
                  </div>

                  <div className="ml-6 flex flex-col gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => navigate(`/jobs/${application.jobId}`)}
                      className="whitespace-nowrap"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View Job
                    </Button>
                    {application.status === "Interview" && (
                      <Button size="sm" className="whitespace-nowrap">
                        Join Interview
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredApplications.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <div className="text-muted-foreground">
                <AlertCircle className="h-12 w-12 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No applications found</h3>
                <p>Try adjusting your search or filter criteria.</p>
                <Button className="mt-4" onClick={() => navigate("/jobs")}>
                  Browse Jobs
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default StudentApplications;