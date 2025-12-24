
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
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

interface FormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  channelPartner: string;
  monthlyInvestment: string;
}

interface FormErrors {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  channelPartner?: string;
}

export function FooterForm() {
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
    console.log('Input change:', name, value); // Debug log
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSelectChange = (name: string, value: string) => {
    console.log('Select change:', name, value); // Debug log
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user selects
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = () => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.company.trim()) newErrors.company = "Company is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Invalid email format";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.channelPartner.trim()) newErrors.channelPartner = "Please select an option";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted with data:', formData); // Debug log

    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please correct the errors.",
        variant: "destructive"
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
      const submitData = {
        timestamp: new Date().toISOString(),
        ...formData,
        source: 'Digital Mojo Performance Landing Page - Footer Form'
      };

      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submitData)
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
      navigate('/thankyou');
    } catch (error) {
      console.error('Submission error:', error);
      toast({
        title: 'Error',
        description: 'Submission failed. Try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-foreground">Name*</Label>
            <Input 
              id="name" 
              name="name" 
              value={formData.name} 
              onChange={handleInputChange}
              className={`bg-white text-black border-2 ${errors.name ? 'border-red-500' : 'border-gray-300'} focus:border-blue-500 focus:outline-none`}
              placeholder="Your name"
            />
            {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
          </div>

          {/* Company */}
          <div className="space-y-2">
            <Label htmlFor="company" className="text-foreground">Company*</Label>
            <Input 
              id="company" 
              name="company" 
              value={formData.company} 
              onChange={handleInputChange}
              className={`bg-white text-black border-2 ${errors.company ? 'border-red-500' : 'border-gray-300'} focus:border-blue-500 focus:outline-none`}
              placeholder="Company name"
            />
            {errors.company && <p className="text-sm text-red-500">{errors.company}</p>}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-foreground">Email*</Label>
            <Input 
              id="email" 
              name="email" 
              type="email"
              value={formData.email} 
              onChange={handleInputChange}
              className={`bg-white text-black border-2 ${errors.email ? 'border-red-500' : 'border-gray-300'} focus:border-blue-500 focus:outline-none`}
              placeholder="your@email.com"
            />
            {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-foreground">Phone*</Label>
            <Input 
              id="phone" 
              name="phone" 
              value={formData.phone} 
              onChange={handleInputChange}
              className={`bg-white text-black border-2 ${errors.phone ? 'border-red-500' : 'border-gray-300'} focus:border-blue-500 focus:outline-none`}
              placeholder="Phone number"
            />
            {errors.phone && <p className="text-sm text-red-500">{errors.phone}</p>}
          </div>

          {/* Channel Partner Dropdown */}
          <div className="space-y-2">
            <Label className="text-foreground">Are you a channel partner?*</Label>
            <Select value={formData.channelPartner} onValueChange={(value) => handleSelectChange('channelPartner', value)}>
              <SelectTrigger className={`w-full bg-white text-black border-2 ${errors.channelPartner ? 'border-red-500' : 'border-gray-300'} focus:border-blue-500 focus:outline-none`}>
                <SelectValue placeholder="Select Yes or No" />
              </SelectTrigger>
              <SelectContent className="bg-white border-gray-300">
                <SelectItem value="yes">Yes</SelectItem>
                <SelectItem value="no">No</SelectItem>
              </SelectContent>
            </Select>
            {errors.channelPartner && <p className="text-sm text-red-500">{errors.channelPartner}</p>}
          </div>

          {/* Monthly Investment Dropdown */}
          <div className="space-y-2">
            <Label className="text-foreground">Monthly Marketing Investment</Label>
            <Select value={formData.monthlyInvestment} onValueChange={(value) => handleSelectChange('monthlyInvestment', value)}>
              <SelectTrigger className="bg-white text-black border-2 border-gray-300 focus:border-blue-500 focus:outline-none">
                <SelectValue placeholder="1 Lakh - 5 Lakhs" />
              </SelectTrigger>
              <SelectContent className="bg-white border-gray-300">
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
        <Button type="submit" disabled={isLoading} className="bg-red-600 hover:bg-red-700 text-white">
          {isLoading ? 'Submitting...' : 'Enquire Now'}
        </Button>
      </form>

      {/* Channel Partner Dialog */}
      <AlertDialog open={showChannelPartnerDialog} onOpenChange={setShowChannelPartnerDialog}>
        <AlertDialogContent className="bg-white border-gray-300">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-black">Channel Partner Notice</AlertDialogTitle>
            <AlertDialogDescription className="text-gray-600">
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
}
