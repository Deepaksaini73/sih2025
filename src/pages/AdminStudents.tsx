import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Search, Eye, Download, Mail } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navbar from "@/components/Navbar";

const AdminStudents = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName") || "Admin User";
  
  const [searchTerm, setSearchTerm] = useState("");
  const [filterBranch, setFilterBranch] = useState("all");
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);

  // TODO: Replace with real students API
  const students = [
    {
      id: "1",
      name: "John Doe",
      email: "john@student.com",
      rollNo: "CS2020001",
      branch: "Computer Science",
      semester: "8th",
      gpa: "8.5",
      phone: "+91 9876543210",
      address: "Mumbai, Maharashtra",
      status: "Active",
      applications: 5,
      placed: false,
      skills: ["React", "Node.js", "Python", "MongoDB"]
    },
    {
      id: "2",
      name: "Jane Smith",
      email: "jane@student.com",
      rollNo: "IT2020002",
      branch: "Information Technology",
      semester: "8th",
      gpa: "9.2",
      phone: "+91 9876543211",
      address: "Delhi, India",
      status: "Active",
      applications: 8,
      placed: true,
      skills: ["Java", "Spring Boot", "AWS", "MySQL"]
    },
    {
      id: "3",
      name: "Alex Johnson",
      email: "alex@student.com",
      rollNo: "CS2020003",
      branch: "Computer Science",
      semester: "6th",
      gpa: "8.8",
      phone: "+91 9876543212",
      address: "Bangalore, Karnataka",
      status: "Active",
      applications: 3,
      placed: false,
      skills: ["React", "Python", "Django", "PostgreSQL"]
    },
    {
      id: "4",
      name: "Sarah Wilson",
      email: "sarah@student.com",
      rollNo: "EC2020004",
      branch: "Electronics",
      semester: "8th",
      gpa: "9.0",
      phone: "+91 9876543213",
      address: "Chennai, Tamil Nadu",
      status: "Active",
      applications: 6,
      placed: true,
      skills: ["Python", "Machine Learning", "TensorFlow", "OpenCV"]
    },
    {
      id: "5",
      name: "Mike Brown",
      email: "mike@student.com",
      rollNo: "ME2020005",
      branch: "Mechanical",
      semester: "8th",
      gpa: "7.8",
      phone: "+91 9876543214",
      address: "Pune, Maharashtra",
      status: "Active",
      applications: 2,
      placed: false,
      skills: ["AutoCAD", "SolidWorks", "MATLAB", "Project Management"]
    }
  ];

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.rollNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBranch = filterBranch === "all" || student.branch === filterBranch;
    return matchesSearch && matchesBranch;
  });

  const branches = [...new Set(students.map(s => s.branch))];

  const handleViewStudent = (student: any) => {
    setSelectedStudent(student);
    setViewModalOpen(true);
  };

  const exportStudentData = () => {
    // TODO: Connect to real API for export
    console.log("Exporting student data...");
  };

  const getStatusColor = (status: string, placed: boolean) => {
    if (placed) return "bg-green-100 text-green-800";
    return status === "Active" ? "bg-blue-100 text-blue-800" : "bg-gray-100 text-gray-800";
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar userRole="admin" userName={userName} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <Button variant="ghost" onClick={() => navigate("/admin/dashboard")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <Button onClick={exportStudentData}>
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>All Students ({filteredStudents.length})</CardTitle>
              <div className="flex gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search students..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-64"
                  />
                </div>
                <Select value={filterBranch} onValueChange={setFilterBranch}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by branch" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Branches</SelectItem>
                    {branches.map(branch => (
                      <SelectItem key={branch} value={branch}>{branch}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredStudents.map((student) => (
                <div key={student.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold">
                        {student.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold">{student.name}</h3>
                          <Badge className={getStatusColor(student.status, student.placed)}>
                            {student.placed ? "Placed" : student.status}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-muted-foreground mb-3">
                          <div><span className="font-medium">Roll No:</span> {student.rollNo}</div>
                          <div><span className="font-medium">Branch:</span> {student.branch}</div>
                          <div><span className="font-medium">Semester:</span> {student.semester}</div>
                          <div><span className="font-medium">GPA:</span> {student.gpa}</div>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>Applications: {student.applications}</span>
                          <span>•</span>
                          <span>{student.email}</span>
                        </div>

                        <div className="flex flex-wrap gap-1 mt-2">
                          {student.skills.slice(0, 3).map((skill, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                          {student.skills.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{student.skills.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 ml-4">
                      <Button variant="outline" size="sm" onClick={() => handleViewStudent(student)}>
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => window.open(`mailto:${student.email}`)}>
                        <Mail className="h-4 w-4 mr-1" />
                        Email
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* View Student Modal */}
        <Dialog open={viewModalOpen} onOpenChange={setViewModalOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Student Details</DialogTitle>
            </DialogHeader>
            {selectedStudent && (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-xl font-semibold">
                    {selectedStudent.name.split(' ').map((n: string) => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{selectedStudent.name}</h3>
                    <p className="text-muted-foreground">{selectedStudent.email}</p>
                    <Badge className={getStatusColor(selectedStudent.status, selectedStudent.placed)}>
                      {selectedStudent.placed ? "Placed" : selectedStudent.status}
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><span className="font-medium">Roll Number:</span> {selectedStudent.rollNo}</div>
                  <div><span className="font-medium">Branch:</span> {selectedStudent.branch}</div>
                  <div><span className="font-medium">Semester:</span> {selectedStudent.semester}</div>
                  <div><span className="font-medium">GPA:</span> {selectedStudent.gpa}</div>
                  <div><span className="font-medium">Phone:</span> {selectedStudent.phone}</div>
                  <div><span className="font-medium">Applications:</span> {selectedStudent.applications}</div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Address</h4>
                  <p className="text-sm text-muted-foreground">{selectedStudent.address}</p>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedStudent.skills.map((skill: string, index: number) => (
                      <Badge key={index} variant="outline">{skill}</Badge>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t">
                  <Button variant="outline" onClick={() => window.open(`mailto:${selectedStudent.email}`)}>
                    <Mail className="h-4 w-4 mr-2" />
                    Send Email
                  </Button>
                  <Button onClick={() => console.log("View applications for", selectedStudent.id)}>
                    View Applications
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default AdminStudents;