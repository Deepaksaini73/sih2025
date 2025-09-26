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
      case "Applied": return "bg-blue-100 text-blue-800";
      case "Shortlisted": return "bg-yellow-100 text-yellow-800";
      case "Interview": return "bg-purple-100 text-purple-800";
      case "Offer": case "Placed": return "bg-green-100 text-green-800";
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
    <div className="min-h-screen bg-gray-50">
      <Navbar userRole="student" userName={userName} />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 text-center md:text-left">
          <h1 className="text-3xl lg:text-4xl font-bold mb-2">My Applications</h1>
          <p className="text-muted-foreground text-sm lg:text-base">
            Track your job application progress
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-6 gap-4 mb-8">
          {Object.entries(statusCounts).map(([key, value]) => {
            const colorClasses = {
              all: "text-primary",
              applied: "text-blue-600",
              shortlisted: "text-yellow-600",
              interview: "text-purple-600",
              offer: "text-green-600",
              rejected: "text-red-600"
            };
            return (
              <Card
                key={key}
                className={`cursor-pointer transition-all hover:shadow-lg rounded-lg border border-gray-200 ${
                  filterStatus === key ? "ring-2 ring-primary" : ""
                }`}
                onClick={() => setFilterStatus(key)}
              >
                <CardContent className="p-5 text-center">
                  <p className={`text-2xl font-bold ${colorClasses[key]}`}>{value}</p>
                  <p className="text-sm text-muted-foreground capitalize">{key}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Search and Filter */}
        <Card className="mb-8 hover:shadow-md transition-shadow rounded-lg border border-gray-200">
          <CardContent className="p-6 flex flex-col sm:flex-row gap-4 items-center">
            <div className="flex-1 relative w-full sm:w-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by job title or company..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full"
              />
            </div>
            <Button variant="outline" className="whitespace-nowrap">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </Button>
          </CardContent>
        </Card>

        {/* Applications List */}
        <div className="space-y-4">
          {filteredApplications.map((application) => (
            <Card
              key={application.id}
              className="hover:shadow-xl transition-all duration-300 rounded-lg border border-gray-200 bg-white"
            >
              <CardContent className="p-6 flex flex-col md:flex-row justify-between">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                        {application.jobTitle}
                      </h3>
                      <p className="text-muted-foreground">{application.company}</p>
                    </div>
                    <Badge
                      className={`flex items-center gap-1 px-2 py-1 text-xs rounded ${getStatusColor(
                        application.status
                      )}`}
                    >
                      {getStatusIcon(application.status)}
                      <span>{application.status}</span>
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
                    <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <p className="text-sm"><strong>Feedback:</strong> {application.feedback}</p>
                    </div>
                  )}
                </div>

                <div className="mt-4 md:mt-0 ml-0 md:ml-6 flex flex-col gap-2">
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
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredApplications.length === 0 && (
          <Card className="mt-6 rounded-lg border border-gray-200 hover:shadow-lg transition-all duration-300 bg-white">
            <CardContent className="p-12 text-center">
              <div className="text-muted-foreground">
                <AlertCircle className="h-12 w-12 mx-auto mb-4 text-red-500" />
                <h3 className="text-lg font-semibold mb-2">No applications found</h3>
                <p>Try adjusting your search or filter criteria.</p>
                <Button
                  className="mt-4 bg-primary text-white hover:bg-primary/90 transition"
                  onClick={() => navigate("/jobs")}
                >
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
