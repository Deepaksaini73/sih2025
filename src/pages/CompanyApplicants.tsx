import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, Download, CheckCircle, XCircle, User } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";

const CompanyApplicants = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const userName = localStorage.getItem("userName") || "TechCorp Inc.";
  
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedApplicant, setSelectedApplicant] = useState<any>(null);

  // TODO: Replace with real applicants API
  const applicants = [
    {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      phone: "+91 9876543210",
      gpa: "8.5",
      branch: "Computer Science",
      semester: "8th",
      jobTitle: "Frontend Developer",
      appliedDate: "2024-01-20",
      status: "New",
      skills: ["React", "TypeScript", "Node.js", "JavaScript"],
      experience: "2 internships, 1 project",
      resumeUrl: "#"
    },
    {
      id: "2",
      name: "Jane Smith",
      email: "jane@example.com",
      phone: "+91 9876543211",
      gpa: "9.2",
      branch: "Information Technology",
      semester: "8th",
      jobTitle: "Backend Developer",
      appliedDate: "2024-01-19",
      status: "Shortlisted",
      skills: ["Java", "Spring Boot", "AWS", "MySQL"],
      experience: "3 projects, 1 internship",
      resumeUrl: "#"
    },
    {
      id: "3",
      name: "Alex Johnson",
      email: "alex@example.com",
      phone: "+91 9876543212",
      gpa: "8.8",
      branch: "Computer Science",
      semester: "8th",
      jobTitle: "Full Stack Developer",
      appliedDate: "2024-01-18",
      status: "Interview",
      skills: ["React", "Python", "Django", "PostgreSQL"],
      experience: "4 projects, 2 internships",
      resumeUrl: "#"
    },
    {
      id: "4",
      name: "Sarah Wilson",
      email: "sarah@example.com",
      phone: "+91 9876543213",
      gpa: "9.0",
      branch: "Electronics",
      semester: "8th",
      jobTitle: "Data Scientist",
      appliedDate: "2024-01-17",
      status: "New",
      skills: ["Python", "Machine Learning", "TensorFlow", "SQL"],
      experience: "Research project, 1 internship",
      resumeUrl: "#"
    }
  ];

  const handleViewApplicant = (applicant: any) => {
    setSelectedApplicant(applicant);
    setViewModalOpen(true);
  };

  const handleStatusUpdate = (applicantId: string, newStatus: string, action: string) => {
    // TODO: Connect to real API
    console.log(`${action} applicant:`, applicantId, "New status:", newStatus);
    toast({
      title: `Applicant ${action}!`,
      description: `The applicant has been ${action.toLowerCase()}.`,
    });
  };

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
    <div className="min-h-screen bg-background">
      <Navbar userRole="company" userName={userName} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center mb-6">
          <Button variant="ghost" onClick={() => navigate("/company/dashboard")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Job Applicants</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {applicants.map((applicant) => (
                <div key={applicant.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold">
                        {applicant.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold">{applicant.name}</h3>
                          <Badge className={getStatusColor(applicant.status)}>
                            {applicant.status}
                          </Badge>
                        </div>
                        
                        <div className="text-sm text-muted-foreground mb-2">
                          <p>Applied for: <span className="font-medium">{applicant.jobTitle}</span></p>
                          <p>Branch: {applicant.branch} • GPA: {applicant.gpa} • {applicant.semester} Semester</p>
                          <p>Applied on: {applicant.appliedDate}</p>
                        </div>

                        <div className="flex flex-wrap gap-1 mb-3">
                          {applicant.skills.slice(0, 3).map((skill, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                          {applicant.skills.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{applicant.skills.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 ml-4">
                      <Button variant="outline" size="sm" onClick={() => handleViewApplicant(applicant)}>
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                      {applicant.status === "New" && (
                        <>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleStatusUpdate(applicant.id, "Shortlisted", "Shortlisted")}
                            className="text-green-600 hover:text-green-700"
                          >
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Shortlist
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleStatusUpdate(applicant.id, "Rejected", "Rejected")}
                            className="text-red-600 hover:text-red-700"
                          >
                            <XCircle className="h-4 w-4 mr-1" />
                            Reject
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* View Applicant Modal */}
        <Dialog open={viewModalOpen} onOpenChange={setViewModalOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Applicant Details</DialogTitle>
            </DialogHeader>
            {selectedApplicant && (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-xl font-semibold">
                    {selectedApplicant.name.split(' ').map((n: string) => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{selectedApplicant.name}</h3>
                    <p className="text-muted-foreground">{selectedApplicant.email}</p>
                    <p className="text-muted-foreground">{selectedApplicant.phone}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Branch:</span> {selectedApplicant.branch}
                  </div>
                  <div>
                    <span className="font-medium">Semester:</span> {selectedApplicant.semester}
                  </div>
                  <div>
                    <span className="font-medium">GPA:</span> {selectedApplicant.gpa}
                  </div>
                  <div>
                    <span className="font-medium">Applied For:</span> {selectedApplicant.jobTitle}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedApplicant.skills.map((skill: string, index: number) => (
                      <Badge key={index} variant="outline">{skill}</Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Experience</h4>
                  <p className="text-sm text-muted-foreground">{selectedApplicant.experience}</p>
                </div>

                <div className="flex justify-between items-center pt-4 border-t">
                  <Button variant="outline" onClick={() => window.open(selectedApplicant.resumeUrl)}>
                    <Download className="h-4 w-4 mr-2" />
                    Download Resume
                  </Button>
                  
                  <div className="flex gap-2">
                    {selectedApplicant.status === "New" && (
                      <>
                        <Button 
                          variant="outline"
                          onClick={() => {
                            handleStatusUpdate(selectedApplicant.id, "Shortlisted", "Shortlisted");
                            setViewModalOpen(false);
                          }}
                          className="text-green-600 hover:text-green-700"
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Shortlist
                        </Button>
                        <Button 
                          variant="outline"
                          onClick={() => {
                            handleStatusUpdate(selectedApplicant.id, "Rejected", "Rejected");
                            setViewModalOpen(false);
                          }}
                          className="text-red-600 hover:text-red-700"
                        >
                          <XCircle className="h-4 w-4 mr-1" />
                          Reject
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default CompanyApplicants;