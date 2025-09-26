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
    <div className="min-h-screen bg-gray-50">
  <Navbar userRole="admin" userName={userName} />

  <div className="container mx-auto px-4 py-10">
    {/* Header */}
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
      <Button variant="ghost" onClick={() => navigate("/admin/dashboard")}>
        <ArrowLeft className="h-5 w-5 mr-2" />
        Back to Dashboard
      </Button>
      <Button onClick={exportStudentData} className="flex items-center">
        <Download className="h-5 w-5 mr-2" />
        Export All Students
      </Button>
    </div>

    {/* Filters */}
    <Card className="mb-6 p-6 bg-white shadow-lg rounded-xl">
      <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
        <div className="relative w-full md:w-1/3">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search students..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 w-full"
          />
        </div>
        <Select value={filterBranch} onValueChange={setFilterBranch} className="w-full md:w-1/4">
          <SelectTrigger className="w-full">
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
    </Card>

    {/* Student Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredStudents.map((student) => (
        <Card key={student.id} className="hover:shadow-2xl transition-shadow rounded-xl overflow-hidden">
          <div className="p-6">
            {/* Avatar & Name */}
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                {student.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{student.name}</h3>
                <Badge className={getStatusColor(student.status, student.placed)}>
                  {student.placed ? "Placed" : student.status}
                </Badge>
              </div>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-2 text-sm text-gray-500 mb-3">
              <div><span className="font-medium">Roll No:</span> {student.rollNo}</div>
              <div><span className="font-medium">Branch:</span> {student.branch}</div>
              <div><span className="font-medium">Semester:</span> {student.semester}</div>
              <div><span className="font-medium">GPA:</span> {student.gpa}</div>
            </div>

            {/* Contact & Applications */}
            <div className="flex flex-col sm:flex-row gap-2 text-sm text-gray-500 mb-3">
              <span>Applications: {student.applications}</span>
              <span>•</span>
              <span>{student.email}</span>
            </div>

            {/* Skills */}
            <div className="flex flex-wrap gap-2">
              {student.skills.slice(0, 3).map((skill, index) => (
                <Badge key={index} variant="outline" className="text-xs">{skill}</Badge>
              ))}
              {student.skills.length > 3 && (
                <Badge variant="outline" className="text-xs">+{student.skills.length - 3} more</Badge>
              )}
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-2 mt-4">
              <Button variant="outline" size="sm" onClick={() => handleViewStudent(student)}>
                <Eye className="h-4 w-4 mr-1" /> View
              </Button>
              <Button variant="outline" size="sm" onClick={() => window.open(`mailto:${student.email}`)}>
                <Mail className="h-4 w-4 mr-1" /> Email
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>

    {/* View Student Modal */}
    <Dialog open={viewModalOpen} onOpenChange={setViewModalOpen}>
      <DialogContent className="max-w-2xl p-6 bg-white rounded-xl shadow-xl">
        {selectedStudent && (
          <>
            <DialogHeader>
              <DialogTitle>{selectedStudent.name} - Details</DialogTitle>
            </DialogHeader>

            <div className="space-y-6">
              {/* Avatar & Contact */}
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
                  {selectedStudent.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{selectedStudent.name}</h3>
                  <p className="text-gray-500">{selectedStudent.email}</p>
                  <Badge className={getStatusColor(selectedStudent.status, selectedStudent.placed)}>
                    {selectedStudent.placed ? "Placed" : selectedStudent.status}
                  </Badge>
                </div>
              </div>

              {/* Info Grid */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><span className="font-medium">Roll No:</span> {selectedStudent.rollNo}</div>
                <div><span className="font-medium">Branch:</span> {selectedStudent.branch}</div>
                <div><span className="font-medium">Semester:</span> {selectedStudent.semester}</div>
                <div><span className="font-medium">GPA:</span> {selectedStudent.gpa}</div>
                <div><span className="font-medium">Phone:</span> {selectedStudent.phone}</div>
                <div><span className="font-medium">Applications:</span> {selectedStudent.applications}</div>
              </div>

              {/* Address */}
              <div>
                <h4 className="font-medium mb-1">Address</h4>
                <p className="text-gray-500 text-sm">{selectedStudent.address}</p>
              </div>

              {/* Skills */}
              <div>
                <h4 className="font-medium mb-1">Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedStudent.skills.map((skill, idx) => (
                    <Badge key={idx} variant="outline">{skill}</Badge>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-2 pt-4 border-t">
                <Button variant="outline" onClick={() => window.open(`mailto:${selectedStudent.email}`)}>
                  <Mail className="h-4 w-4 mr-2" /> Send Email
                </Button>
                <Button onClick={() => console.log("View applications for", selectedStudent.id)}>
                  View Applications
                </Button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  </div>
</div>

  );
};

export default AdminStudents;