import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Search, Filter, MapPin, Briefcase, Clock, DollarSign } from "lucide-react";
import Navbar from "@/components/Navbar";
import JobCard from "@/components/JobCard";
import { mockJobs } from "@/data/mockData";

const Jobs = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedWorkModes, setSelectedWorkModes] = useState<string[]>([]);

  const userRole = localStorage.getItem("userRole") as "student" | "company" | "admin" | null;
  const userName = localStorage.getItem("userName");

  const jobTypes = ["Full Time", "Part Time", "Internship", "Contract"];
  const workModes = ["On Site", "Remote", "Hybrid"];

  const filteredJobs = mockJobs.filter(job => {
    const matchesSearch = searchTerm === "" || 
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesLocation = location === "" || 
      job.location.toLowerCase().includes(location.toLowerCase());
    
    const matchesType = selectedTypes.length === 0 || selectedTypes.includes(job.type);
    const matchesWorkMode = selectedWorkModes.length === 0 || selectedWorkModes.includes(job.workMode);
    
    return matchesSearch && matchesLocation && matchesType && matchesWorkMode;
  });

  const handleTypeChange = (type: string, checked: boolean) => {
    if (checked) {
      setSelectedTypes(prev => [...prev, type]);
    } else {
      setSelectedTypes(prev => prev.filter(t => t !== type));
    }
  };

  const handleWorkModeChange = (mode: string, checked: boolean) => {
    if (checked) {
      setSelectedWorkModes(prev => [...prev, mode]);
    } else {
      setSelectedWorkModes(prev => prev.filter(m => m !== mode));
    }
  };

  const clearFilters = () => {
    setSelectedTypes([]);
    setSelectedWorkModes([]);
    setSearchTerm("");
    setLocation("");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar userRole={userRole} userName={userName} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Find Your Dream Job</h1>
          <p className="text-muted-foreground">Discover opportunities that match your skills and interests</p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Search className="h-5 w-5 mr-2" />
              Search Jobs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col lg:flex-row gap-4 mb-4">
              <div className="flex-1">
                <Input
                  placeholder="Job title, company, or keywords"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full"
                />
              </div>
              <div className="flex-1">
                <Input
                  placeholder="City, state, or remote"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full"
                />
              </div>
              <Button onClick={() => setShowFilters(!showFilters)} variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </div>

            {showFilters && (
              <div className="border-t pt-4">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Job Type Filter */}
                  <div>
                    <h4 className="font-medium mb-3">Job Type</h4>
                    <div className="space-y-2">
                      {jobTypes.map(type => (
                        <div key={type} className="flex items-center space-x-2">
                          <Checkbox
                            id={type}
                            checked={selectedTypes.includes(type)}
                            onCheckedChange={(checked) => handleTypeChange(type, checked as boolean)}
                          />
                          <label htmlFor={type} className="text-sm">{type}</label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Work Mode Filter */}
                  <div>
                    <h4 className="font-medium mb-3">Work Mode</h4>
                    <div className="space-y-2">
                      {workModes.map(mode => (
                        <div key={mode} className="flex items-center space-x-2">
                          <Checkbox
                            id={mode}
                            checked={selectedWorkModes.includes(mode)}
                            onCheckedChange={(checked) => handleWorkModeChange(mode, checked as boolean)}
                          />
                          <label htmlFor={mode} className="text-sm">{mode}</label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="flex flex-col justify-end">
                    <Button variant="outline" onClick={clearFilters} className="mb-2">
                      Clear All Filters
                    </Button>
                    <Button onClick={() => setShowFilters(false)}>
                      Apply Filters
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Results Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold">Job Results</h2>
            <p className="text-muted-foreground">{filteredJobs.length} jobs found</p>
          </div>
          
          {/* Active Filters */}
          {(selectedTypes.length > 0 || selectedWorkModes.length > 0) && (
            <div className="flex flex-wrap gap-2">
              {selectedTypes.map(type => (
                <Badge key={type} variant="secondary" className="cursor-pointer" 
                  onClick={() => handleTypeChange(type, false)}>
                  {type} ×
                </Badge>
              ))}
              {selectedWorkModes.map(mode => (
                <Badge key={mode} variant="secondary" className="cursor-pointer"
                  onClick={() => handleWorkModeChange(mode, false)}>
                  {mode} ×
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Job Grid */}
        {filteredJobs.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job) => (
              <JobCard 
                key={job.id} 
                job={job}
                onApply={(jobId) => {
                  if (userRole === "student") {
                    // TODO: Connect to real API
                    console.log("Apply to job:", jobId);
                  } else {
                    navigate("/login");
                  }
                }}
                onSave={(jobId) => {
                  // TODO: Connect to real API
                  console.log("Save job:", jobId);
                }}
              />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No jobs found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search criteria or filters to find more opportunities.
              </p>
              <Button onClick={clearFilters}>Clear Filters</Button>
            </CardContent>
          </Card>
        )}

        {/* Load More (if needed) */}
        {filteredJobs.length > 0 && (
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Jobs
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Jobs;