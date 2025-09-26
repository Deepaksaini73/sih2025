import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle, XCircle, Eye, Briefcase, User } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";

const AdminApprovals = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const userName = localStorage.getItem("userName") || "Admin User";
  
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  // TODO: Replace with real pending approvals API
  const pendingJobs = [
    {
      id: "1",
      title: "Software Engineer",
      company: "Google Inc.",
      companyEmail: "hr@google.com",
      location: "Mumbai",
      type: "Full Time",
      stipend: "₹50,000",
      postedDate: "2024-01-20",
      description: "We are looking for a talented software engineer...",
      requirements: "Bachelor's in CS, 2+ years experience",
      skills: ["React", "Node.js", "Python"]
    },
    {
      id: "2", 
      title: "Data Scientist",
      company: "Microsoft",
      companyEmail: "careers@microsoft.com",
      location: "Bangalore",
      type: "Internship",
      stipend: "₹45,000",
      postedDate: "2024-01-19",
      description: "Join our data science team...",
      requirements: "PhD in Statistics or related field",
      skills: ["Python", "Machine Learning", "SQL"]
    },
    {
      id: "3",
      title: "Product Manager",
      company: "Amazon",
      companyEmail: "jobs@amazon.com",
      location: "Hyderabad",
      type: "Full Time",
      stipend: "₹40,000",
      postedDate: "2024-01-18",
      description: "Lead product development initiatives...",
      requirements: "MBA, 3+ years PM experience",
      skills: ["Product Strategy", "Analytics", "Leadership"]
    }
  ];

  const pendingUsers = [
    {
      id: "1",
      name: "John Doe",
      email: "john@student.com",
      role: "Student",
      registrationDate: "2024-01-20",
      branch: "Computer Science",
      semester: "8th",
      gpa: "8.5"
    },
    {
      id: "2",
      name: "TechCorp Inc.",
      email: "hr@techcorp.com", 
      role: "Company",
      registrationDate: "2024-01-19",
      industry: "Technology",
      employees: "50-200"
    },
    {
      id: "3",
      name: "Jane Smith",
      email: "jane@faculty.edu",
      role: "Faculty",
      registrationDate: "2024-01-18",
      department: "Computer Science",
      position: "Assistant Professor"
    }
  ];

  const handleApprove = (itemId: string, type: string) => {
    // TODO: Connect to real API
    console.log(`Approve ${type}:`, itemId);
    toast({
      title: `${type} Approved!`,
      description: `The ${type.toLowerCase()} has been approved successfully.`,
    });
  };

  const handleReject = (itemId: string, type: string) => {
    // TODO: Connect to real API
    console.log(`Reject ${type}:`, itemId);
    toast({
      title: `${type} Rejected!`,
      description: `The ${type.toLowerCase()} has been rejected.`,
    });
  };

  const handleView = (item: any) => {
    setSelectedItem(item);
    setViewModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar userRole="admin" userName={userName} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center mb-6">
          <Button variant="ghost" onClick={() => navigate("/admin/dashboard")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Pending Approvals</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="jobs" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="jobs">Job Postings ({pendingJobs.length})</TabsTrigger>
                <TabsTrigger value="users">User Registrations ({pendingUsers.length})</TabsTrigger>
              </TabsList>
              
              <TabsContent value="jobs" className="space-y-4">
                {pendingJobs.map((job) => (
                  <div key={job.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Briefcase className="h-5 w-5 text-primary" />
                          <h3 className="text-lg font-semibold">{job.title}</h3>
                          <Badge variant="outline">{job.type}</Badge>
                        </div>
                        
                        <div className="text-sm text-muted-foreground mb-3">
                          <p><span className="font-medium">Company:</span> {job.company}</p>
                          <p><span className="font-medium">Location:</span> {job.location}</p>
                          <p><span className="font-medium">Stipend:</span> {job.stipend}</p>
                          <p><span className="font-medium">Posted:</span> {job.postedDate}</p>
                        </div>

                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {job.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 ml-4">
                        <Button variant="outline" size="sm" onClick={() => handleView(job)}>
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleApprove(job.id, "Job")}
                          className="text-green-600 hover:text-green-700"
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleReject(job.id, "Job")}
                          className="text-red-600 hover:text-red-700"
                        >
                          <XCircle className="h-4 w-4 mr-1" />
                          Reject
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="users" className="space-y-4">
                {pendingUsers.map((user) => (
                  <div key={user.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold">{user.name}</h3>
                            <Badge variant="outline">{user.role}</Badge>
                          </div>
                          
                          <div className="text-sm text-muted-foreground mb-2">
                            <p><span className="font-medium">Email:</span> {user.email}</p>
                            <p><span className="font-medium">Registered:</span> {user.registrationDate}</p>
                            {user.role === "Student" && (
                              <>
                                <p><span className="font-medium">Branch:</span> {user.branch}</p>
                                <p><span className="font-medium">Semester:</span> {user.semester}</p>
                                <p><span className="font-medium">GPA:</span> {user.gpa}</p>
                              </>
                            )}
                            {user.role === "Company" && (
                              <>
                                <p><span className="font-medium">Industry:</span> {user.industry}</p>
                                <p><span className="font-medium">Employees:</span> {user.employees}</p>
                              </>
                            )}
                            {user.role === "Faculty" && (
                              <>
                                <p><span className="font-medium">Department:</span> {user.department}</p>
                                <p><span className="font-medium">Position:</span> {user.position}</p>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 ml-4">
                        <Button variant="outline" size="sm" onClick={() => handleView(user)}>
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleApprove(user.id, "User")}
                          className="text-green-600 hover:text-green-700"
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleReject(user.id, "User")}
                          className="text-red-600 hover:text-red-700"
                        >
                          <XCircle className="h-4 w-4 mr-1" />
                          Reject
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* View Details Modal */}
        <Dialog open={viewModalOpen} onOpenChange={setViewModalOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {selectedItem?.title ? "Job Details" : "User Details"}
              </DialogTitle>
            </DialogHeader>
            {selectedItem && (
              <div className="space-y-4">
                {selectedItem.title ? (
                  // Job details
                  <>
                    <div>
                      <h3 className="text-xl font-semibold">{selectedItem.title}</h3>
                      <p className="text-muted-foreground">{selectedItem.company}</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div><span className="font-medium">Location:</span> {selectedItem.location}</div>
                      <div><span className="font-medium">Type:</span> {selectedItem.type}</div>
                      <div><span className="font-medium">Stipend:</span> {selectedItem.stipend}</div>
                      <div><span className="font-medium">Posted:</span> {selectedItem.postedDate}</div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Description</h4>
                      <p className="text-sm text-muted-foreground">{selectedItem.description}</p>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Requirements</h4>
                      <p className="text-sm text-muted-foreground">{selectedItem.requirements}</p>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Required Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedItem.skills.map((skill: string, index: number) => (
                          <Badge key={index} variant="outline">{skill}</Badge>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  // User details
                  <>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-xl font-semibold">
                        {selectedItem.name.split(' ').map((n: string) => n[0]).join('')}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold">{selectedItem.name}</h3>
                        <p className="text-muted-foreground">{selectedItem.email}</p>
                        <Badge variant="outline">{selectedItem.role}</Badge>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div><span className="font-medium">Registered:</span> {selectedItem.registrationDate}</div>
                      <div><span className="font-medium">Role:</span> {selectedItem.role}</div>
                      {selectedItem.branch && <div><span className="font-medium">Branch:</span> {selectedItem.branch}</div>}
                      {selectedItem.semester && <div><span className="font-medium">Semester:</span> {selectedItem.semester}</div>}
                      {selectedItem.gpa && <div><span className="font-medium">GPA:</span> {selectedItem.gpa}</div>}
                      {selectedItem.industry && <div><span className="font-medium">Industry:</span> {selectedItem.industry}</div>}
                      {selectedItem.employees && <div><span className="font-medium">Employees:</span> {selectedItem.employees}</div>}
                      {selectedItem.department && <div><span className="font-medium">Department:</span> {selectedItem.department}</div>}
                      {selectedItem.position && <div><span className="font-medium">Position:</span> {selectedItem.position}</div>}
                    </div>
                  </>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default AdminApprovals;