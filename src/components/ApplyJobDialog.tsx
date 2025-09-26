import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { FileText, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ApplyJobDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  jobTitle: string;
  company: string;
}

const ApplyJobDialog = ({ open, onOpenChange, jobTitle, company }: ApplyJobDialogProps) => {
  const { toast } = useToast();
  const [applicationMethod, setApplicationMethod] = useState<"one-click" | "manual">("one-click");
  const [formData, setFormData] = useState({
    coverLetter: "",
    expectedSalary: "",
    availableDate: "",
    portfolio: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOneClickApply = async () => {
    setIsSubmitting(true);
    // TODO: Connect to real API
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Application Submitted!",
        description: `Your application for ${jobTitle} at ${company} has been submitted with your default resume.`,
      });
      onOpenChange(false);
    }, 1500);
  };

  const handleManualApply = async () => {
    setIsSubmitting(true);
    // TODO: Connect to real API
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Application Submitted!",
        description: `Your detailed application for ${jobTitle} at ${company} has been submitted.`,
      });
      onOpenChange(false);
      setFormData({
        coverLetter: "",
        expectedSalary: "",
        availableDate: "",
        portfolio: ""
      });
    }, 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Apply for {jobTitle}</DialogTitle>
          <DialogDescription>
            {company} • Choose your application method
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <RadioGroup
            value={applicationMethod}
            onValueChange={(value) => setApplicationMethod(value as "one-click" | "manual")}
            className="space-y-4"
          >
            <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-accent transition-colors">
              <RadioGroupItem value="one-click" id="one-click" />
              <Label htmlFor="one-click" className="flex-1 cursor-pointer">
                <div className="flex items-center">
                  <FileText className="h-5 w-5 mr-3 text-primary" />
                  <div>
                    <div className="font-medium">One-click apply with my resume</div>
                    <div className="text-sm text-muted-foreground">
                      Apply instantly using your default resume and profile
                    </div>
                  </div>
                </div>
              </Label>
            </div>

            <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-accent transition-colors">
              <RadioGroupItem value="manual" id="manual" />
              <Label htmlFor="manual" className="flex-1 cursor-pointer">
                <div className="flex items-center">
                  <Upload className="h-5 w-5 mr-3 text-primary" />
                  <div>
                    <div className="font-medium">Apply manually</div>
                    <div className="text-sm text-muted-foreground">
                      Customize your application with additional details
                    </div>
                  </div>
                </div>
              </Label>
            </div>
          </RadioGroup>

          {applicationMethod === "manual" && (
            <div className="space-y-4 border-t pt-4">
              <div>
                <Label htmlFor="coverLetter">Cover Letter</Label>
                <Textarea
                  id="coverLetter"
                  placeholder="Write a brief cover letter..."
                  value={formData.coverLetter}
                  onChange={(e) => setFormData(prev => ({ ...prev, coverLetter: e.target.value }))}
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="expectedSalary">Expected Salary</Label>
                  <Input
                    id="expectedSalary"
                    placeholder="e.g., $50,000"
                    value={formData.expectedSalary}
                    onChange={(e) => setFormData(prev => ({ ...prev, expectedSalary: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="availableDate">Available Date</Label>
                  <Input
                    id="availableDate"
                    type="date"
                    value={formData.availableDate}
                    onChange={(e) => setFormData(prev => ({ ...prev, availableDate: e.target.value }))}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="portfolio">Portfolio/Website (Optional)</Label>
                <Input
                  id="portfolio"
                  placeholder="https://yourportfolio.com"
                  value={formData.portfolio}
                  onChange={(e) => setFormData(prev => ({ ...prev, portfolio: e.target.value }))}
                />
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={applicationMethod === "one-click" ? handleOneClickApply : handleManualApply}
            disabled={isSubmitting}
            className="min-w-[120px]"
          >
            {isSubmitting ? "Submitting..." : "Submit Application"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ApplyJobDialog;