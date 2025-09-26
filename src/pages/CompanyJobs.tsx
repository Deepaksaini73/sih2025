import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, Edit, Plus, Calendar, MapPin, Users } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import { mockJobs } from "@/data/mockData";

const CompanyJobs = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const userName = localStorage.getItem("userName") || "TechCorp Inc.";
  
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<any>(null);

  // TODO: Replace with real company jobs API
  const companyJobs = mockJobs.slice(0, 6).map(job => ({
    ...job,
    applications: Math.floor(Math.random() * 50) + 10,
    status: Math.random() > 0.5 ? "Active" : "Draft"
  }));

  const handleViewJob = (job: any) => {
    setSelectedJob(job);
    setViewModalOpen(true);
  };

  const handleEditJob = (job: any) => {
    setSelectedJob(job);
    setEditModalOpen(true);
  };

  const handleSaveEdit = () => {
    // TODO: Connect to real API
    console.log("Job updated:", selectedJob);
    toast({
      title: "Job Updated!",
      description: "Your job posting has been updated successfully.",
    });
    setEditModalOpen(false);
  };

  const getStatusColor = (status: string) => {
    return status === "Active" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800";
  };

  return (
   <div className="min-h-screen bg-gray-50">
  <Navbar userRole="company" userName={userName} />

  <div className="container mx-auto px-4 py-10">
    {/* Header */}
    <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
      <Button variant="ghost" onClick={() => navigate("/company/dashboard")} className="flex items-center">
        <ArrowLeft className="h-4 w-4 mr-2" /> Back to Dashboard
      </Button>
      <Button onClick={() => navigate("/company/post-job")} className="flex items-center bg-primary text-white hover:bg-primary/90">
        <Plus className="h-4 w-4 mr-2" /> Post New Job
      </Button>
    </div>

    {/* Job Postings Card */}
    <Card className="bg-white shadow-lg rounded-xl">
      <CardHeader>
        <CardTitle className="text-lg md:text-xl font-semibold">My Job Postings ({companyJobs.length})</CardTitle>
      </CardHeader>

      <CardContent className="grid gap-6">
        {companyJobs.map((job) => (
          <div key={job.id} className="flex flex-col md:flex-row justify-between border rounded-lg p-6 hover:shadow-md transition-shadow bg-white">
            {/* Job Info */}
            <div className="flex-1 mb-4 md:mb-0">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
                <Badge className={getStatusColor(job.status)}>{job.status}</Badge>
              </div>

              <div className="flex flex-wrap gap-4 text-gray-500 text-sm mb-3">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" /> {job.location}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" /> Posted {job.postedDate}
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" /> {job.applications} applications
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-3">
                <Badge variant="outline">{job.type}</Badge>
                <Badge variant="outline">{job.stipend}</Badge>
              </div>

              <p className="text-gray-500 text-sm line-clamp-2">{job.description}</p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 md:flex-col">
              <Button variant="outline" size="sm" onClick={() => handleViewJob(job)}>
                <Eye className="h-4 w-4 mr-1" /> View
              </Button>
              <Button variant="outline" size="sm" onClick={() => handleEditJob(job)}>
                <Edit className="h-4 w-4 mr-1" /> Edit
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>

    {/* View Job Modal */}
    <Dialog open={viewModalOpen} onOpenChange={setViewModalOpen}>
      <DialogContent className="max-w-2xl bg-white rounded-xl p-6 shadow-lg">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">Job Details</DialogTitle>
        </DialogHeader>

        {selectedJob && (
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">{selectedJob.title}</h3>
              <p className="text-gray-500">{selectedJob.company}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
              <div><span className="font-medium">Location:</span> {selectedJob.location}</div>
              <div><span className="font-medium">Type:</span> {selectedJob.type}</div>
              <div><span className="font-medium">Stipend:</span> {selectedJob.stipend}</div>
              <div><span className="font-medium">Applications:</span> {selectedJob.applications}</div>
            </div>

            <div>
              <h4 className="font-medium mb-2">Description</h4>
              <p className="text-sm text-gray-500">{selectedJob.description}</p>
            </div>

            <div>
              <h4 className="font-medium mb-2">Required Skills</h4>
              <div className="flex flex-wrap gap-2">
                {selectedJob.skills.map((skill, idx) => (
                  <Badge key={idx} variant="outline">{skill}</Badge>
                ))}
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>

    {/* Edit Job Modal */}
    <Dialog open={editModalOpen} onOpenChange={setEditModalOpen}>
      <DialogContent className="max-w-2xl bg-white rounded-xl p-6 shadow-lg">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">Edit Job</DialogTitle>
        </DialogHeader>

        {selectedJob && (
          <div className="space-y-4">
            <div>
              <Label htmlFor="edit-title">Job Title</Label>
              <Input
                id="edit-title"
                value={selectedJob.title}
                onChange={(e) => setSelectedJob({ ...selectedJob, title: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-location">Location</Label>
                <Input
                  id="edit-location"
                  value={selectedJob.location}
                  onChange={(e) => setSelectedJob({ ...selectedJob, location: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-stipend">Stipend</Label>
                <Input
                  id="edit-stipend"
                  value={selectedJob.stipend}
                  onChange={(e) => setSelectedJob({ ...selectedJob, stipend: e.target.value })}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="edit-description">Description</Label>
              <Textarea
                id="edit-description"
                value={selectedJob.description}
                onChange={(e) => setSelectedJob({ ...selectedJob, description: e.target.value })}
                rows={4}
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" onClick={() => setEditModalOpen(false)}>Cancel</Button>
              <Button onClick={handleSaveEdit}>Save Changes</Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  </div>
</div>

  );
};

export default CompanyJobs;