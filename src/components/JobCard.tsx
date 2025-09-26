import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bookmark, BookmarkCheck, MapPin, Clock, DollarSign } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface JobCardProps {
  job: {
    id: string;
    title: string;
    company: string;
    companyLogo?: string;
    location: string;
    type: string;
    workMode: string;
    stipend?: string;
    description: string;
    postedDate: string;
    skills: string[];
  };
  onApply?: (jobId: string) => void;
  onSave?: (jobId: string) => void;
  isApplied?: boolean;
  isSaved?: boolean;
  showCompanyLogo?: boolean;
}

const JobCard = ({ 
  job, 
  onApply, 
  onSave, 
  isApplied = false, 
  isSaved = false,
  showCompanyLogo = true 
}: JobCardProps) => {
  const navigate = useNavigate();
  const [saved, setSaved] = useState(isSaved);

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSaved(!saved);
    onSave?.(job.id);
  };

  const handleApply = (e: React.MouseEvent) => {
    e.stopPropagation();
    onApply?.(job.id);
  };

  const handleViewDetails = () => {
    navigate(`/jobs/${job.id}`);
  };

  const getCompanyInitials = (companyName: string) => {
    return companyName
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getCompanyColor = (companyName: string) => {
    const colors = [
      'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-pink-500', 
      'bg-yellow-500', 'bg-indigo-500', 'bg-red-500', 'bg-teal-500'
    ];
    const index = companyName.length % colors.length;
    return colors[index];
  };

  return (
    <Card className="group border border-border/40 hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 bg-gradient-to-br from-card to-card/80 backdrop-blur-sm cursor-pointer">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-4">
            {showCompanyLogo && (
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg transition-transform duration-300 group-hover:scale-110 ${getCompanyColor(job.company)}`}>
                {getCompanyInitials(job.company)}
              </div>
            )}
            <div>
              <h3 className="font-bold text-xl text-foreground group-hover:text-primary transition-colors duration-300">
                {job.title}
              </h3>
              <p className="text-muted-foreground font-medium text-base">{job.company}</p>
              <div className="flex items-center text-sm text-muted-foreground mt-2 space-x-4">
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-1" />
                  {job.location}
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {job.postedDate}
                </div>
              </div>
            </div>
          </div>
          <button onClick={handleSave} className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110">
            {saved ? <BookmarkCheck className="h-6 w-6 text-primary" /> : <Bookmark className="h-6 w-6" />}
          </button>
        </div>

        <div className="flex flex-wrap gap-3 mb-6">
          <Badge variant="secondary" className="px-3 py-1 bg-accent/30 text-foreground border-accent/50">{job.type}</Badge>
          <Badge variant="secondary" className="px-3 py-1 bg-accent/30 text-foreground border-accent/50">{job.workMode}</Badge>
          {job.stipend && (
            <Badge variant="outline" className="border-primary/30 text-primary bg-primary/10 px-3 py-1 font-semibold">
              <DollarSign className="h-4 w-4 mr-1" />
              {job.stipend}
            </Badge>
          )}
        </div>

        <p className="text-muted-foreground text-sm mb-6 line-clamp-3 leading-relaxed">
          {job.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {job.skills.slice(0, 3).map((skill, index) => (
            <Badge 
              key={index} 
              variant="outline" 
              className="text-xs px-3 py-1 bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors duration-300"
            >
              {skill}
            </Badge>
          ))}
          {job.skills.length > 3 && (
            <Badge 
              variant="outline" 
              className="text-xs px-3 py-1 border-primary/30 text-primary hover:bg-primary/10 transition-colors duration-300"
            >
              +{job.skills.length - 3} more
            </Badge>
          )}
        </div>

        <div className="flex space-x-3">
          <Button 
            onClick={handleApply}
            disabled={isApplied}
            className="flex-1 transition-all duration-300 hover:scale-105 hover:shadow-lg bg-gradient-to-r from-primary to-teal-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isApplied ? "✓ Applied" : "Apply Now"}
          </Button>
          <Button 
            variant="outline" 
            onClick={handleViewDetails}
            className="flex-1 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:bg-primary/10 hover:border-primary"
          >
            Read More
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default JobCard;