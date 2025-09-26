import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bookmark, BookmarkCheck, MapPin, Clock, DollarSign, Building2, Eye } from "lucide-react";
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
  const [isHovered, setIsHovered] = useState(false);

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

  const getCompanyGradient = (companyName: string) => {
    const gradients = [
      'from-blue-500 to-cyan-500',
      'from-emerald-500 to-teal-500', 
      'from-purple-500 to-pink-500',
      'from-orange-500 to-red-500',
      'from-yellow-500 to-orange-500',
      'from-indigo-500 to-purple-500',
      'from-red-500 to-pink-500',
      'from-teal-500 to-blue-500'
    ];
    const index = companyName.length % gradients.length;
    return gradients[index];
  };

  const timeAgo = (dateString: string) => {
    // Simple time ago calculation - you can enhance this
    return dateString;
  };

  return (
    <Card 
      className="group relative overflow-hidden border-0 bg-white/70 backdrop-blur-xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Gradient border effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-teal-500/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="absolute inset-[1px] bg-white/90 backdrop-blur-xl rounded-xl"></div>
      
      {/* Background pattern */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/5 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
      
      <CardContent className="relative p-7">
        {/* Header Section */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-start space-x-4 flex-1">
            {showCompanyLogo && (
              <div className="relative">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${getCompanyGradient(job.company)} flex items-center justify-center text-white font-bold text-lg shadow-xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                  {job.companyLogo ? (
                    <img src={job.companyLogo} alt={job.company} className="w-full h-full object-cover rounded-2xl" />
                  ) : (
                    getCompanyInitials(job.company)
                  )}
                </div>
                {/* Floating dot indicator */}
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
              </div>
            )}
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-xl text-gray-900 group-hover:text-primary transition-colors duration-300 leading-tight mb-1">
                    {job.title}
                  </h3>
                  <div className="flex items-center space-x-2 mb-3">
                    <Building2 className="h-4 w-4 text-gray-500" />
                    <p className="text-gray-700 font-semibold text-base">{job.company}</p>
                  </div>
                </div>
                
                <button 
                  onClick={handleSave} 
                  className={`p-2 rounded-xl transition-all duration-300 hover:scale-110 ${saved ? 'bg-primary/10 text-primary' : 'hover:bg-gray-100'}`}
                >
                  {saved ? (
                    <BookmarkCheck className="h-5 w-5 text-primary" />
                  ) : (
                    <Bookmark className="h-5 w-5 text-gray-500 hover:text-primary" />
                  )}
                </button>
              </div>
              
              <div className="flex items-center text-sm text-gray-600 space-x-6">
                <div className="flex items-center space-x-1">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span className="font-medium">{job.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>{timeAgo(job.postedDate)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Job Type Badges */}
        <div className="flex flex-wrap gap-2 mb-5">
          <Badge className="px-3 py-1.5 bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition-colors duration-200 font-medium">
            {job.type}
          </Badge>
          <Badge className="px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition-colors duration-200 font-medium">
            {job.workMode}
          </Badge>
          {job.stipend && (
            <Badge className="px-3 py-1.5 bg-gradient-to-r from-yellow-50 to-orange-50 text-orange-700 border border-orange-200 hover:from-yellow-100 hover:to-orange-100 transition-all duration-200 font-semibold">
              <DollarSign className="h-3 w-3 mr-1" />
              {job.stipend}
            </Badge>
          )}
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-6 line-clamp-2 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
          {job.description}
        </p>

        {/* Skills */}
        <div className="flex flex-wrap gap-2 mb-7">
          {job.skills.slice(0, 4).map((skill, index) => (
            <Badge 
              key={index} 
              variant="outline" 
              className="text-xs px-3 py-1.5 bg-primary/5 text-primary border-primary/20 hover:bg-primary/10 hover:border-primary/40 transition-all duration-300 font-medium"
            >
              {skill}
            </Badge>
          ))}
          {job.skills.length > 4 && (
            <Badge 
              variant="outline" 
              className="text-xs px-3 py-1.5 border-gray-300 text-gray-600 hover:bg-gray-50 transition-all duration-300 font-medium"
            >
              +{job.skills.length - 4} more
            </Badge>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <Button 
            onClick={handleApply}
            disabled={isApplied}
            className={`flex-1 h-12 font-semibold transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] ${
              isApplied 
                ? 'bg-green-500 hover:bg-green-600 text-white cursor-default' 
                : 'bg-gradient-to-r from-primary via-primary to-teal-600 hover:from-primary/90 hover:via-primary/90 hover:to-teal-500 text-white shadow-lg hover:shadow-xl hover:shadow-primary/25'
            }`}
          >
            {isApplied ? (
              <>
                <span className="mr-2">✓</span>
                Applied Successfully
              </>
            ) : (
              'Apply Now'
            )}
          </Button>
          
          <Button 
            variant="outline" 
            onClick={handleViewDetails}
            className="flex-1 h-12 font-semibold border-2 border-gray-200 hover:border-primary hover:bg-primary/5 hover:text-primary transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] group/btn"
          >
            <Eye className="h-4 w-4 mr-2 group-hover/btn:animate-pulse" />
            View Details
          </Button>
        </div>

        {/* Hover effect overlay */}
        <div className={`absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-teal/5 rounded-xl opacity-0 transition-opacity duration-500 pointer-events-none ${isHovered ? 'opacity-100' : ''}`}></div>
      </CardContent>
    </Card>
  );
};

export default JobCard;