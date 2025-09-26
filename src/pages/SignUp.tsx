import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Progress } from "@/components/ui/progress";
import { useNavigate } from "react-router-dom";
import { User, Building, GraduationCap, ChevronLeft, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";

type UserRole = "student" | "company" | "admin";

interface FormData {
  role: UserRole | "";
  // General Info
  name: string;
  email: string;
  password: string;
  phone: string;
  
  // Student specific
  rollNo?: string;
  gpa?: string;
  department?: string;
  semester?: string;
  skills?: string;
  
  // Company specific
  companyName?: string;
  website?: string;
  companyBio?: string;
  recruiterRole?: string;
  
  // Admin specific
  adminRole?: string;
}

const SignUp = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    role: "",
    name: "",
    email: "",
    password: "",
    phone: "",
  });

  const updateFormData = (updates: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const getMaxSteps = () => {
    switch (formData.role) {
      case "student": return 5;
      case "company": return 4;
      case "admin": return 3;
      default: return 2;
    }
  };

  const getProgress = () => {
    return (currentStep / getMaxSteps()) * 100;
  };

  const handleNext = () => {
    if (currentStep < getMaxSteps()) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    // TODO: Connect to real API
    console.log("Registration data:", formData);
    navigate("/login");
  };

  const renderRoleSelection = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold">Choose Your Role</h2>
        <p className="text-muted-foreground">Select your role to continue with registration</p>
      </div>
      
      <RadioGroup
        value={formData.role}
        onValueChange={(value: UserRole) => updateFormData({ role: value })}
        className="space-y-4"
      >
        <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-muted/50 cursor-pointer">
          <RadioGroupItem value="student" id="student" />
          <User className="h-6 w-6 text-primary" />
          <div>
            <Label htmlFor="student" className="text-base font-medium">Student</Label>
            <p className="text-sm text-muted-foreground">Looking for internships and job opportunities</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-muted/50 cursor-pointer">
          <RadioGroupItem value="company" id="company" />
          <Building className="h-6 w-6 text-primary" />
          <div>
            <Label htmlFor="company" className="text-base font-medium">Company/Recruiter</Label>
            <p className="text-sm text-muted-foreground">Post jobs and hire talented students</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-muted/50 cursor-pointer">
          <RadioGroupItem value="admin" id="admin" />
          <GraduationCap className="h-6 w-6 text-primary" />
          <div>
            <Label htmlFor="admin" className="text-base font-medium">Faculty/Admin</Label>
            <p className="text-sm text-muted-foreground">Manage placements and student applications</p>
          </div>
        </div>
      </RadioGroup>
    </div>
  );

  const renderGeneralInfo = () => (
    <div className="space-y-4">
      <div className="text-center">
        <h2 className="text-2xl font-bold">General Information</h2>
        <p className="text-muted-foreground">Tell us about yourself</p>
      </div>
      
      <div className="space-y-4">
        <div>
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => updateFormData({ name: e.target.value })}
            placeholder="Enter your full name"
          />
        </div>
        
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => updateFormData({ email: e.target.value })}
            placeholder="Enter your email"
          />
        </div>
        
        <div>
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            value={formData.password}
            onChange={(e) => updateFormData({ password: e.target.value })}
            placeholder="Create a password"
          />
        </div>
        
        <div>
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            value={formData.phone}
            onChange={(e) => updateFormData({ phone: e.target.value })}
            placeholder="Enter your phone number"
          />
        </div>
      </div>
    </div>
  );

  const renderStudentAcademics = () => (
    <div className="space-y-4">
      <div className="text-center">
        <h2 className="text-2xl font-bold">Academic Information</h2>
        <p className="text-muted-foreground">Your academic details</p>
      </div>
      
      <div className="space-y-4">
        <div>
          <Label htmlFor="rollNo">Roll Number</Label>
          <Input
            id="rollNo"
            value={formData.rollNo || ""}
            onChange={(e) => updateFormData({ rollNo: e.target.value })}
            placeholder="Enter your roll number"
          />
        </div>
        
        <div>
          <Label htmlFor="gpa">GPA</Label>
          <Input
            id="gpa"
            value={formData.gpa || ""}
            onChange={(e) => updateFormData({ gpa: e.target.value })}
            placeholder="Enter your GPA"
          />
        </div>
        
        <div>
          <Label htmlFor="department">Department</Label>
          <Input
            id="department"
            value={formData.department || ""}
            onChange={(e) => updateFormData({ department: e.target.value })}
            placeholder="Enter your department"
          />
        </div>
        
        <div>
          <Label htmlFor="semester">Current Semester</Label>
          <Input
            id="semester"
            value={formData.semester || ""}
            onChange={(e) => updateFormData({ semester: e.target.value })}
            placeholder="Enter current semester"
          />
        </div>
      </div>
    </div>
  );

  const renderStudentResume = () => (
    <div className="space-y-4">
      <div className="text-center">
        <h2 className="text-2xl font-bold">Resume & Portfolio</h2>
        <p className="text-muted-foreground">Upload or build your resume</p>
      </div>
      
      <div className="space-y-4">
        <div className="border-2 border-dashed border-muted rounded-lg p-8 text-center">
          <div className="space-y-2">
            <p className="text-lg font-medium">Upload Resume</p>
            <p className="text-sm text-muted-foreground">Drag and drop your resume or click to browse</p>
            <Button variant="outline">Choose File</Button>
          </div>
        </div>
        
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-2">Or</p>
          <Button variant="outline" className="w-full">
            Use Resume Builder
          </Button>
        </div>
      </div>
    </div>
  );

  const renderStudentSkills = () => (
    <div className="space-y-4">
      <div className="text-center">
        <h2 className="text-2xl font-bold">Skills & Experience</h2>
        <p className="text-muted-foreground">Tell us about your skills</p>
      </div>
      
      <div className="space-y-4">
        <div>
          <Label htmlFor="skills">Skills (comma separated)</Label>
          <Textarea
            id="skills"
            value={formData.skills || ""}
            onChange={(e) => updateFormData({ skills: e.target.value })}
            placeholder="e.g., JavaScript, React, Python, Machine Learning"
            rows={3}
          />
        </div>
        
        <div>
          <Label htmlFor="projects">Projects (Optional)</Label>
          <Textarea
            placeholder="Describe your key projects"
            rows={3}
          />
        </div>
        
        <div>
          <Label htmlFor="certifications">Certifications (Optional)</Label>
          <Textarea
            placeholder="List your certifications"
            rows={2}
          />
        </div>
      </div>
    </div>
  );

  const renderCompanyDetails = () => (
    <div className="space-y-4">
      <div className="text-center">
        <h2 className="text-2xl font-bold">Company Details</h2>
        <p className="text-muted-foreground">Information about your company</p>
      </div>
      
      <div className="space-y-4">
        <div>
          <Label htmlFor="companyName">Company Name</Label>
          <Input
            id="companyName"
            value={formData.companyName || ""}
            onChange={(e) => updateFormData({ companyName: e.target.value })}
            placeholder="Enter company name"
          />
        </div>
        
        <div>
          <Label htmlFor="website">Website</Label>
          <Input
            id="website"
            value={formData.website || ""}
            onChange={(e) => updateFormData({ website: e.target.value })}
            placeholder="https://yourcompany.com"
          />
        </div>
        
        <div>
          <Label htmlFor="companyBio">Company Description</Label>
          <Textarea
            id="companyBio"
            value={formData.companyBio || ""}
            onChange={(e) => updateFormData({ companyBio: e.target.value })}
            placeholder="Brief description about your company"
            rows={3}
          />
        </div>
      </div>
    </div>
  );

  const renderRecruiterProfile = () => (
    <div className="space-y-4">
      <div className="text-center">
        <h2 className="text-2xl font-bold">Recruiter Profile</h2>
        <p className="text-muted-foreground">Your role in the company</p>
      </div>
      
      <div className="space-y-4">
        <div>
          <Label htmlFor="recruiterRole">Your Role</Label>
          <Input
            id="recruiterRole"
            value={formData.recruiterRole || ""}
            onChange={(e) => updateFormData({ recruiterRole: e.target.value })}
            placeholder="e.g., HR Manager, Talent Acquisition"
          />
        </div>
        
        <div className="border rounded-lg p-4">
          <h3 className="font-medium mb-2">Profile Picture</h3>
          <div className="border-2 border-dashed border-muted rounded-lg p-6 text-center">
            <p className="text-sm text-muted-foreground">Upload your profile picture</p>
            <Button variant="outline" size="sm" className="mt-2">Choose File</Button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAdminDetails = () => (
    <div className="space-y-4">
      <div className="text-center">
        <h2 className="text-2xl font-bold">Faculty/Admin Details</h2>
        <p className="text-muted-foreground">Your administrative role</p>
      </div>
      
      <div className="space-y-4">
        <div>
          <Label htmlFor="department">Department</Label>
          <Input
            id="department"
            value={formData.department || ""}
            onChange={(e) => updateFormData({ department: e.target.value })}
            placeholder="Enter your department"
          />
        </div>
        
        <div>
          <Label htmlFor="adminRole">Administrative Role</Label>
          <Input
            id="adminRole"
            value={formData.adminRole || ""}
            onChange={(e) => updateFormData({ adminRole: e.target.value })}
            placeholder="e.g., Placement Officer, HOD, Dean"
          />
        </div>
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    if (currentStep === 1) return renderRoleSelection();
    if (currentStep === 2) return renderGeneralInfo();
    
    if (formData.role === "student") {
      if (currentStep === 3) return renderStudentAcademics();
      if (currentStep === 4) return renderStudentResume();
      if (currentStep === 5) return renderStudentSkills();
    }
    
    if (formData.role === "company") {
      if (currentStep === 3) return renderCompanyDetails();
      if (currentStep === 4) return renderRecruiterProfile();
    }
    
    if (formData.role === "admin") {
      if (currentStep === 3) return renderAdminDetails();
    }
    
    return null;
  };

  const canProceed = () => {
    if (currentStep === 1) return formData.role !== "";
    if (currentStep === 2) return formData.name && formData.email && formData.password && formData.phone;
    return true; // For demo purposes, allow proceeding on other steps
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <CardTitle>Create Account</CardTitle>
                  <CardDescription>
                    Step {currentStep} of {getMaxSteps()}
                  </CardDescription>
                </div>
                <div className="text-sm text-muted-foreground">
                  {Math.round(getProgress())}% Complete
                </div>
              </div>
              <Progress value={getProgress()} className="h-2" />
            </CardHeader>
            
            <CardContent>
              {renderCurrentStep()}
              
              <div className="flex justify-between mt-8">
                <Button
                  variant="outline"
                  onClick={handlePrev}
                  disabled={currentStep === 1}
                >
                  <ChevronLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>
                
                {currentStep === getMaxSteps() ? (
                  <Button onClick={handleSubmit}>
                    Complete Registration
                  </Button>
                ) : (
                  <Button
                    onClick={handleNext}
                    disabled={!canProceed()}
                  >
                    Next
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                )}
              </div>
              
              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <button
                    onClick={() => navigate("/login")}
                    className="text-primary hover:underline"
                  >
                    Sign in
                  </button>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SignUp;