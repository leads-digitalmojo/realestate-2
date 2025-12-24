
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface LeadFormProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  channelPartner: string;
  monthlyInvestment: string;
}

interface FormErrors {
  [key: string]: string | undefined;
}

export const LeadForm = ({ isOpen, onClose }: LeadFormProps) => {
  const { toast } = useToast();
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);
  const [showChannelPartnerDialog, setShowChannelPartnerDialog] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [formData, setFormData] = useState<FormData>({
    name: '',
    company: '',
    email: '',
    phone: '',
    channelPartner: '',
    monthlyInvestment: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = () => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    else if (formData.name.trim().length < 2)
      newErrors.name = 'Name must be at least 2 characters';

    if (!formData.company.trim()) newErrors.company = 'Company is required';

    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Invalid email address';

    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    else if (!/^[\+]?[\d\s\-\(\)]{10,}$/.test(formData.phone))
      newErrors.phone = 'Invalid phone number';

    if (!formData.channelPartner.trim()) newErrors.channelPartner = 'Please select an option';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast({
        title: 'Validation Error',
        description: 'Please correct the errors and try again.',
        variant: 'destructive'
      });
      return;
    }

    // Check if user selected "yes" for channel partner
    if (formData.channelPartner === 'yes') {
      setShowChannelPartnerDialog(true);
      return;
    }

    setIsLoading(true);
    try {
      const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzkTb1YHjCqnWQDKgQFc6S9DiSCGBdhXG1FtSfV2-vKpbfDKfw8k2mi_w2oaea51KOE/exec';

      const payload = {
        ...formData,
        timestamp: new Date().toISOString(),
        source: 'Digital Mojo Performance Landing Page - Lead Form Popup'
      };

      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        channelPartner: '',
        monthlyInvestment: ''
      });

      setErrors({});
      onClose();
      navigate('/thankyou');
    } catch (error) {
      console.error('Submit error:', error);
      toast({
        title: 'Submission Error',
        description: 'Please try again later.',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-2xl max-w-[95vw] max-h-[90vh] overflow-y-auto bg-background border-border text-foreground">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-center text-foreground">
              Get Your Free Strategy Call
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Row 1 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1">
                <Label htmlFor="name" className="text-sm font-medium text-foreground">Name*</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your name"
                  className={`h-9 text-sm bg-background text-foreground border ${
                    errors.name ? 'border-destructive' : 'border-border'
                  }`}
                />
                {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
              </div>

              <div className="space-y-1">
                <Label htmlFor="company" className="text-sm font-medium text-foreground">Company*</Label>
                <Input
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  placeholder="Company name"
                  className={`h-9 text-sm bg-background text-foreground border ${
                    errors.company ? 'border-destructive' : 'border-border'
                  }`}
                />
                {errors.company && <p className="text-xs text-destructive">{errors.company}</p>}
              </div>

              <div className="space-y-1">
                <Label htmlFor="email" className="text-sm font-medium text-foreground">Email*</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your@email.com"
                  className={`h-9 text-sm bg-background text-foreground border ${
                    errors.email ? 'border-destructive' : 'border-border'
                  }`}
                />
                {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1">
                <Label htmlFor="phone" className="text-sm font-medium text-foreground">Phone*</Label>
                <Input
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Phone number"
                  className={`h-9 text-sm bg-background text-foreground border ${
                    errors.phone ? 'border-destructive' : 'border-border'
                  }`}
                />
                {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
              </div>

              <div className="space-y-1">
                <Label className="text-sm font-medium text-foreground">Are you a channel partner?*</Label>
                <Select
                  value={formData.channelPartner}
                  onValueChange={(value) => handleSelectChange('channelPartner', value)}
                >
                  <SelectTrigger
                    className={`h-9 text-sm bg-background text-foreground border ${
                      errors.channelPartner ? 'border-destructive' : 'border-border'
                    }`}
                  >
                    <SelectValue placeholder="Select Yes or No" />
                  </SelectTrigger>
                  <SelectContent className="bg-background border-border">
                    <SelectItem value="yes">Yes</SelectItem>
                    <SelectItem value="no">No</SelectItem>
                  </SelectContent>
                </Select>
                {errors.channelPartner && <p className="text-xs text-destructive">{errors.channelPartner}</p>}
              </div>

              <div className="space-y-1">
                <Label className="text-sm font-medium text-foreground">Monthly Marketing Investment</Label>
                <Select
                  value={formData.monthlyInvestment}
                  onValueChange={(value) => handleSelectChange('monthlyInvestment', value)}
                >
                  <SelectTrigger className="h-9 text-sm bg-background text-foreground border-border">
                    <SelectValue placeholder="1 Lakh - 5 Lakhs" />
                  </SelectTrigger>
                  <SelectContent className="bg-background border-border">
                    <SelectItem value="1lac-5lac">1 Lakh - 5 Lakhs</SelectItem>
                    <SelectItem value="5lac-10lac">5 Lakhs - 10 Lakhs</SelectItem>
                    <SelectItem value="10lac-25lac">10 Lakhs - 25 Lakhs</SelectItem>
                    <SelectItem value="25lac-50lac">25 Lakhs - 50 Lakhs</SelectItem>
                    <SelectItem value="50lac+">50 Lakhs+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Submit */}
            <div className="flex justify-center pt-2">
              <Button
                type="submit"
                className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-8 rounded-md text-sm"
                disabled={isLoading}
              >
                {isLoading ? 'Submitting...' : 'Enquire Now'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Channel Partner Dialog */}
      <AlertDialog open={showChannelPartnerDialog} onOpenChange={setShowChannelPartnerDialog}>
        <AlertDialogContent className="bg-background border-border">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-foreground">Channel Partner Notice</AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              We don't deal with channel partners or brokers. Please contact us directly if you're the end client.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setShowChannelPartnerDialog(false)} className="bg-red-600 hover:bg-red-700 text-white">
              Understood
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};
