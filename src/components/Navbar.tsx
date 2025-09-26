import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Bell, User, LogOut, Home, Briefcase, FileText, Calendar, Award } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface NavbarProps {
  userRole?: "student" | "company" | "admin" | null;
  userName?: string;
}

const Navbar = ({ userRole, userName }: NavbarProps) => {
  const navigate = useNavigate();
  const [notifications] = useState([
    { id: 1, message: "New job posting: Frontend Developer", time: "2m ago" },
    { id: 2, message: "Application status updated", time: "1h ago" },
    { id: 3, message: "Interview scheduled for tomorrow", time: "3h ago" },
  ]);

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("userName");
    navigate("/");
  };

  const getNavItems = () => {
    switch (userRole) {
      case "student":
        return [
          { label: "Home", path: "/student/dashboard", icon: Home },
          { label: "Jobs", path: "/jobs", icon: Briefcase },
          { label: "My Applications", path: "/student/applications", icon: FileText },
          { label: "Calendar", path: "/student/calendar", icon: Calendar },
          { label: "Certificates", path: "/student/certificates", icon: Award },
        ];
      case "company":
        return [
          { label: "Home", path: "/company/dashboard", icon: Home },
          { label: "Post Job", path: "/company/post-job", icon: Briefcase },
          { label: "My Jobs", path: "/company/jobs", icon: FileText },
          { label: "Applicants", path: "/company/applicants", icon: User },
        ];
      case "admin":
        return [
          { label: "Home", path: "/admin/dashboard", icon: Home },
          { label: "Approvals", path: "/admin/approvals", icon: FileText },
          { label: "Students", path: "/admin/students", icon: User },
          { label: "Reports", path: "/admin/reports", icon: Award },
        ];
      default:
        return [
          // { label: "Home", path: "/", icon: Home },
          // { label: "Categories", path: "/categories", icon: Briefcase },
          // { label: "Find Jobs", path: "/jobs", icon: FileText },
          // { label: "Post Jobs", path: "/post-jobs", icon: Briefcase },
          // { label: "Apply", path: "/apply", icon: User },
          // { label: "About", path: "/about", icon: Award },
        ];
    }
  };

  return (
    <nav className="border-b bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <button 
              onClick={() => navigate("/")}
              className="text-2xl font-bold bg-gradient-to-r from-primary to-teal-600 bg-clip-text text-transparent hover:scale-105 transition-transform duration-300 font-['Inter',sans-serif]"
            >
              Job Hunt
            </button>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {getNavItems().map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className="flex items-center space-x-1 text-foreground hover:text-primary transition-all duration-300 hover:scale-105 hover:shadow-lg px-3 py-2 rounded-lg hover:bg-accent/10"
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center space-x-4">
            {userRole ? (
              <>
                {/* Notifications */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="relative">
                      <Bell className="h-5 w-5" />
                      <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground rounded-full text-xs h-5 w-5 flex items-center justify-center">
                        {notifications.length}
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-80">
                    <div className="p-2 font-semibold">Notifications</div>
                    <DropdownMenuSeparator />
                    {notifications.map((notification) => (
                      <DropdownMenuItem key={notification.id} className="flex flex-col items-start">
                        <span className="font-medium">{notification.message}</span>
                        <span className="text-sm text-muted-foreground">{notification.time}</span>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* User Menu */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <User className="h-5 w-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <div className="p-2">
                      <p className="font-medium">{userName || "User"}</p>
                      <p className="text-sm text-muted-foreground capitalize">{userRole}</p>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem 
                      onClick={() => navigate(`/${userRole}/profile`)}
                      className="hover:bg-accent hover:text-accent-foreground transition-colors duration-200"
                    >
                      <User className="h-4 w-4 mr-2" />
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onClick={() => navigate("/settings")}
                      className="hover:bg-accent hover:text-accent-foreground transition-colors duration-200"
                    >
                      <Calendar className="h-4 w-4 mr-2" />
                      Settings
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Button 
                  variant="outline" 
                  onClick={() => navigate("/login")}
                  className="hover:scale-105 transition-all duration-300 hover:shadow-lg"
                >
                  Login
                </Button>
                <Button 
                  onClick={() => navigate("/signup")}
                  className="hover:scale-105 transition-all duration-300 hover:shadow-lg bg-gradient-to-r from-primary to-teal-600"
                >
                  Sign Up
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;