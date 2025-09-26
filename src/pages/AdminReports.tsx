import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Download, TrendingUp, Users, Briefcase, Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";

const AdminReports = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const userName = localStorage.getItem("userName") || "Admin User";
  
  const [selectedPeriod, setSelectedPeriod] = useState("this-year");

  // TODO: Replace with real analytics API
  const analytics = {
    overview: {
      totalStudents: 1247,
      placedStudents: 956,
      activeJobs: 23,
      totalCompanies: 42,
      placementRate: 76.7,
      averagePackage: "8.5L"
    },
    monthlyPlacements: [
      { month: "Jan", placements: 45 },
      { month: "Feb", placements: 62 },
      { month: "Mar", placements: 78 },
      { month: "Apr", placements: 89 },
      { month: "May", placements: 95 },
      { month: "Jun", placements: 103 }
    ],
    topCompanies: [
      { name: "TCS", placements: 156, package: "4.5L" },
      { name: "Infosys", placements: 134, package: "5.2L" },
      { name: "Wipro", placements: 89, package: "4.8L" },
      { name: "Google", placements: 23, package: "25L" },
      { name: "Microsoft", placements: 18, package: "22L" }
    ],
    branchWiseData: [
      { branch: "Computer Science", students: 345, placed: 298, rate: 86.4 },
      { branch: "Information Technology", students: 287, placed: 234, rate: 81.5 },
      { branch: "Electronics", students: 198, placed: 156, rate: 78.8 },
      { branch: "Mechanical", students: 234, placed: 167, rate: 71.4 },
      { branch: "Civil", students: 183, placed: 101, rate: 55.2 }
    ],
    salaryRanges: [
      { range: "Below 3L", count: 89 },
      { range: "3-5L", count: 234 },
      { range: "5-8L", count: 345 },
      { range: "8-12L", count: 178 },
      { range: "12-18L", count: 78 },
      { range: "Above 18L", count: 32 }
    ]
  };

  const exportReport = (type: string) => {
    // TODO: Connect to real API
    console.log(`Exporting ${type} report...`);
    toast({
      title: "Report Exported!",
      description: `${type} report has been downloaded successfully.`,
    });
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
          <div className="flex gap-2">
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="this-month">This Month</SelectItem>
                <SelectItem value="this-year">This Year</SelectItem>
                <SelectItem value="last-year">Last Year</SelectItem>
                <SelectItem value="all-time">All Time</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={() => exportReport("Complete")}>
              <Download className="h-4 w-4 mr-2" />
              Export All
            </Button>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Students</p>
                  <p className="text-2xl font-bold">{analytics.overview.totalStudents}</p>
                </div>
                <Users className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Placed Students</p>
                  <p className="text-2xl font-bold">{analytics.overview.placedStudents}</p>
                </div>
                <Award className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Placement Rate</p>
                  <p className="text-2xl font-bold">{analytics.overview.placementRate}%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg Package</p>
                  <p className="text-2xl font-bold">₹{analytics.overview.averagePackage}</p>
                </div>
                <Briefcase className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Monthly Placements */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Monthly Placements Trend</CardTitle>
              <Button variant="outline" size="sm" onClick={() => exportReport("Monthly Trend")}>
                <Download className="h-4 w-4 mr-1" />
                Export
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {analytics.monthlyPlacements.map((month) => (
                  <div key={month.month} className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="font-medium">{month.month} 2024</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-muted rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full" 
                          style={{ width: `${(month.placements / 120) * 100}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{month.placements}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Top Companies */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Top Recruiting Companies</CardTitle>
              <Button variant="outline" size="sm" onClick={() => exportReport("Top Companies")}>
                <Download className="h-4 w-4 mr-1" />
                Export
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {analytics.topCompanies.map((company, index) => (
                  <div key={company.name} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium">{company.name}</p>
                        <p className="text-sm text-muted-foreground">Avg: ₹{company.package}</p>
                      </div>
                    </div>
                    <Badge variant="outline">{company.placements} hired</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Branch-wise Analysis */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Branch-wise Placement Analysis</CardTitle>
              <Button variant="outline" size="sm" onClick={() => exportReport("Branch Analysis")}>
                <Download className="h-4 w-4 mr-1" />
                Export
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analytics.branchWiseData.map((branch) => (
                  <div key={branch.branch} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{branch.branch}</span>
                      <span className="text-sm text-muted-foreground">
                        {branch.placed}/{branch.students} ({branch.rate}%)
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full" 
                        style={{ width: `${branch.rate}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Salary Distribution */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Salary Range Distribution</CardTitle>
              <Button variant="outline" size="sm" onClick={() => exportReport("Salary Distribution")}>
                <Download className="h-4 w-4 mr-1" />
                Export
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {analytics.salaryRanges.map((range) => (
                  <div key={range.range} className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="font-medium">{range.range}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 bg-muted rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full" 
                          style={{ width: `${(range.count / 400) * 100}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{range.count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Export Options */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Export Options</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <Button variant="outline" onClick={() => exportReport("Student Database")} className="h-16 flex flex-col">
                <Download className="h-5 w-5 mb-1" />
                <span>Student Database</span>
              </Button>
              <Button variant="outline" onClick={() => exportReport("Placement Report")} className="h-16 flex flex-col">
                <Download className="h-5 w-5 mb-1" />
                <span>Placement Report</span>
              </Button>
              <Button variant="outline" onClick={() => exportReport("Company Analytics")} className="h-16 flex flex-col">
                <Download className="h-5 w-5 mb-1" />
                <span>Company Analytics</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminReports;