import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Search, MapPin, Users, Star, CheckCircle, ChevronLeft, ChevronRight, Briefcase } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import JobCard from "@/components/JobCard";
import { mockJobs } from "@/data/mockData";
import heroImage from "@/assets/hero-image.jpg";

const Index = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [location, setLocation] = useState("");
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Emmanuel Rice",
      role: "Product Manager",
      content: "I had the privilege of using Job Hunt to search for employment, and it exceeded my expectations. The platform's user-friendly features and the vast array of job listings made my job search a success. I endorse Job Hunt wholeheartedly.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Sarah Johnson",
      role: "UX Designer",
      content: "Job Hunt transformed my career search completely. The interface is intuitive and the job matching algorithm helped me find opportunities I wouldn't have discovered otherwise.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b789?w=100&h=100&fit=crop&crop=face"
    }
  ];

  const companies = [
    { name: "Yahoo", logo: "https://logos-world.net/wp-content/uploads/2020/09/Yahoo-Logo-700x394.png" },
    { name: "Microsoft", logo: "https://img.icons8.com/color/96/000000/microsoft.png" },
    { name: "YouTube", logo: "https://img.icons8.com/color/96/000000/youtube-play.png" },
    { name: "Lenovo", logo: "https://img.icons8.com/color/96/000000/lenovo.png" },
    { name: "Samsung", logo: "https://img.icons8.com/color/96/000000/samsung.png" },
  ];

  const mostSearchedJobs = [
    "Graphic Designer", "Front End Developer", "Data Analyst", "Accountant",
    "Photographer", "Full Stack Developer", "Senior Lecturer", "UX Designer"
  ];

  const services = [
    {
      title: "CV Build",
      description: "We will design a job awarding professional Curriculum Vitae",
      icon: "📄"
    },
    {
      title: "Courses",
      description: "We offer online courses that will help you build your portfolio",
      icon: "🎓",
      highlighted: true
    },
    {
      title: "Seminars",
      description: "We will design a job awarding professional Curriculum Vitae",
      icon: "🎤"
    }
  ];

  const handleSearch = () => {
    navigate(`/jobs?search=${searchTerm}&location=${location}`);
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-teal-50 to-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl font-bold text-foreground">
                  Find and Apply for a Job that suits{" "}
                  <span className="text-primary">you!</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-lg">
                  Here you can find your best job. Explore hundreds of jobs with us. Ready for your next adventure?
                </p>
              </div>

              {/* Search Bar */}
              <div className="flex flex-col sm:flex-row gap-4 p-2 bg-background rounded-lg shadow-lg border">
                <Input
                  placeholder="Job Title or Keyword"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="flex-1 border-none shadow-none"
                />
                <Input
                  placeholder="City or State"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="flex-1 border-none shadow-none"
                />
                <Button onClick={handleSearch} className="whitespace-nowrap">
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </Button>
              </div>

              {/* Most Searched Jobs */}
              <div>
                <p className="text-sm font-medium mb-3">Most Searched Jobs:</p>
                <div className="flex flex-wrap gap-2">
                  {mostSearchedJobs.map((job, index) => (
                    <Badge 
                      key={index} 
                      variant="secondary" 
                      className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                      onClick={() => setSearchTerm(job)}
                    >
                      {job}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative">
              <img 
                src={heroImage} 
                alt="Professional with laptop" 
                className="w-full h-auto rounded-lg shadow-2xl"
              />
              
              {/* Floating Elements */}
              <Card className="absolute top-4 right-4 p-4 bg-primary text-primary-foreground shadow-lg">
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <div>
                    <p className="font-semibold">200+</p>
                    <p className="text-xs opacity-90">Got job on our platform</p>
                  </div>
                </div>
              </Card>

              <Card className="absolute bottom-8 left-4 p-4 shadow-lg">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-semibold text-sm">Congratulations!</p>
                    <p className="text-xs text-muted-foreground">You have got an Email</p>
                  </div>
                </div>
              </Card>

              <Card className="absolute top-1/2 left-0 p-3 shadow-lg bg-primary text-primary-foreground">
                <div className="text-center">
                  <p className="font-semibold">Full Time</p>
                  <p className="text-sm">Graphic Designer</p>
                  <p className="text-xs opacity-90 mt-1">The company seeks to employ the services of a...</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

{/* Platform Features Section */}
<section className="py-5 bg-gradient-to-b from-white to-gray-50">
  <div className="container mx-auto px-4 lg:px-8">
    {/* Heading */}
    <div className="text-center mb-20 max-w-3xl mx-auto">
      <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 mb-6">
        Comprehensive Placement Platform
      </h2>
      <p className="text-lg text-gray-600 leading-relaxed">
        Empowering students, companies, and administrators with a seamless,
        integrated platform for internships and placements.
      </p>
    </div>

    {/* Features Grid */}
    <div className="grid md:grid-cols-3 gap-10">
      {/* For Students */}
      <Card className="p-10 text-center border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group rounded-2xl">
        <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
          <Users className="h-10 w-10 text-blue-600" />
        </div>
        <h3 className="text-2xl font-semibold mb-6 text-gray-900">For Students</h3>
        <ul className="space-y-3 text-left text-gray-600">
          <li className="flex items-center"><CheckCircle className="h-5 w-5 text-primary mr-2" /> Apply to jobs with one click</li>
          <li className="flex items-center"><CheckCircle className="h-5 w-5 text-primary mr-2" /> Track applications in real time</li>
          <li className="flex items-center"><CheckCircle className="h-5 w-5 text-primary mr-2" /> Seamless interview scheduling</li>
          <li className="flex items-center"><CheckCircle className="h-5 w-5 text-primary mr-2" /> Generate digital certificates</li>
        </ul>
      </Card>

      {/* For Companies */}
      <Card className="p-10 text-center border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group rounded-2xl">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-green-200 transition-colors">
          <Briefcase className="h-10 w-10 text-green-600" />
        </div>
        <h3 className="text-2xl font-semibold mb-6 text-gray-900">For Companies</h3>
        <ul className="space-y-3 text-left text-gray-600">
          <li className="flex items-center"><CheckCircle className="h-5 w-5 text-primary mr-2" /> Post job openings easily</li>
          <li className="flex items-center"><CheckCircle className="h-5 w-5 text-primary mr-2" /> Review top candidates</li>
          <li className="flex items-center"><CheckCircle className="h-5 w-5 text-primary mr-2" /> Manage recruitment pipeline</li>
          <li className="flex items-center"><CheckCircle className="h-5 w-5 text-primary mr-2" /> Access recruitment analytics</li>
        </ul>
      </Card>

      {/* For Administrators */}
      <Card className="p-10 text-center border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group rounded-2xl">
        <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-purple-200 transition-colors">
          <Star className="h-10 w-10 text-purple-600" />
        </div>
        <h3 className="text-2xl font-semibold mb-6 text-gray-900">For Administrators</h3>
        <ul className="space-y-3 text-left text-gray-600">
          <li className="flex items-center"><CheckCircle className="h-5 w-5 text-primary mr-2" /> Approve student registrations</li>
          <li className="flex items-center"><CheckCircle className="h-5 w-5 text-primary mr-2" /> Monitor placement activity</li>
          <li className="flex items-center"><CheckCircle className="h-5 w-5 text-primary mr-2" /> Generate detailed reports</li>
          <li className="flex items-center"><CheckCircle className="h-5 w-5 text-primary mr-2" /> Ensure quality control</li>
        </ul>
      </Card>
    </div>
  </div>
</section>


      {/* Featured Jobs Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Featured Jobs</h2>
            <p className="text-muted-foreground">Freshly released job applications</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {mockJobs.slice(0, 6).map((job) => (
              <JobCard 
                key={job.id} 
                job={job}
                onApply={(jobId) => {
                  // TODO: Connect to real API
                  console.log("Apply to job:", jobId);
                }}
                onSave={(jobId) => {
                  // TODO: Connect to real API
                  console.log("Save job:", jobId);
                }}
              />
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" onClick={() => navigate("/jobs")}>
              Find More Jobs
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

{/* Testimonials Section */}
<section className="py-5 bg-gradient-to-b from-gray-50 to-white">
  <div className="container mx-auto px-4 lg:px-8">
    {/* Heading */}
    <div className="text-center mb-16">
      <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 mb-4">
        Testimonials
      </h2>
      <p className="text-lg text-gray-600">
        What our clients are saying about us
      </p>
    </div>

    <div className="grid lg:grid-cols-2 gap-14 items-center">
      {/* Testimonial Content */}
      <div className="space-y-8">
        <div className="relative">
          <blockquote className="text-2xl font-medium text-gray-700 leading-relaxed italic">
            “{testimonials[currentTestimonial].content}”
          </blockquote>
          <span className="absolute -left-6 top-0 text-6xl text-primary opacity-20">
            ❝
          </span>
        </div>

        <div>
          <p className="text-xl font-semibold text-gray-900">
            {testimonials[currentTestimonial].name}
          </p>
          <p className="text-gray-500">
            {testimonials[currentTestimonial].role}
          </p>
        </div>

        {/* Controls */}
        <div className="flex space-x-4">
          <Button
            variant="outline"
            size="icon"
            className="rounded-full hover:bg-primary hover:text-white transition-colors"
            onClick={prevTestimonial}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="rounded-full hover:bg-primary hover:text-white transition-colors"
            onClick={nextTestimonial}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Testimonial Image */}
      <div className="relative">
        <div className="overflow-hidden rounded-2xl shadow-xl group">
          <img
            src={testimonials[currentTestimonial].avatar}
            alt={testimonials[currentTestimonial].name}
            className="w-full h-96 object-cover transform group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>
    </div>
  </div>
</section>


      {/* Trusted Companies Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold">We are trusted by the World's largest companies</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center opacity-60">
            {companies.map((company, index) => (
              <div key={index} className="flex items-center justify-center">
                <img 
                  src={company.logo} 
                  alt={company.name}
                  className="h-12 w-auto grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold">
              Want to get notified on every Job Posting?
            </h2>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input 
                placeholder="Enter Your Email Address"
                className="bg-background text-foreground"
              />
              <Button variant="secondary" className="whitespace-nowrap">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">Job Hunt</h3>
              <p className="text-muted-foreground mb-4">
                Job Hunt is the best platform to rewrite the story of your life. It all begins here!
              </p>
              <div className="flex space-x-4">
                {/* Social Icons */}
                <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white text-sm">f</div>
                <div className="w-8 h-8 bg-blue-400 rounded flex items-center justify-center text-white text-sm">t</div>
                <div className="w-8 h-8 bg-blue-700 rounded flex items-center justify-center text-white text-sm">in</div>
                <div className="w-8 h-8 bg-pink-600 rounded flex items-center justify-center text-white text-sm">ig</div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-primary">About Us</a></li>
                <li><a href="#" className="hover:text-primary">Career</a></li>
                <li><a href="#" className="hover:text-primary">FAQ</a></li>
                <li><a href="#" className="hover:text-primary">Support</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Information</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-primary">Pricing</a></li>
                <li><a href="#" className="hover:text-primary">Blog</a></li>
                <li><a href="#" className="hover:text-primary">Press Kit</a></li>
                <li><a href="#" className="hover:text-primary">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-primary">Terms and Conditions</a></li>
                <li><a href="#" className="hover:text-primary">License Agreement</a></li>
                <li><a href="#" className="hover:text-primary">Copyright Information</a></li>
                <li><a href="#" className="hover:text-primary">Cookies Policy</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground">© 2023 Job Hunt. All rights reserved.</p>
            <Button variant="outline" size="sm">
              English
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;