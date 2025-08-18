import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useLanguage } from "@/hooks/use-language";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertRegistrationSchema } from "@shared/schema";
import { z } from "zod";
import { UserPlus, CheckCircle, AlertCircle, FileText, User, School, Code } from "lucide-react";

const extendedRegistrationSchema = insertRegistrationSchema.extend({
  agreeTerms: z.boolean().refine(val => val === true, "You must agree to the terms and conditions"),
  agreePrivacy: z.boolean().refine(val => val === true, "You must agree to the privacy policy"),
});

type RegistrationFormData = z.infer<typeof extendedRegistrationSchema>;

const moroccanRegions = [
  "Tanger-Tétouan-Al Hoceïma",
  "L'Oriental",
  "Fès-Meknès", 
  "Rabat-Salé-Kénitra",
  "Béni Mellal-Khénifra",
  "Casablanca-Settat",
  "Marrakech-Safi",
  "Drâa-Tafilalet",
  "Souss-Massa",
  "Guelmim-Oued Noun",
  "Laâyoune-Sakia El Hamra",
  "Dakhla-Oued Ed-Dahab"
];

const gradeOptions = [
  "1ère Année Baccalauréat",
  "2ème Année Baccalauréat", 
  "Tronc commun",
  "3ème Année college",
  "2ème Année college",
  "1ère Année college",
  "Other"
];

const programmingLevels = [
  "Beginner (basic syntax, simple programs)",
  "Intermediate (data structures, algorithms)",
  "Advanced (complex projects, multiple languages)",
  "Expert (competitive programming, open source)"
];

const aiExperienceLevels = [
  "No prior experience",
  "Basic understanding (online courses, articles)",
  "Some practical experience (projects, tutorials)",
  "Advanced knowledge (research, competitions)"
];

export default function Register() {
  const { t } = useLanguage();
  const { toast } = useToast();

  const form = useForm<RegistrationFormData>({
    resolver: zodResolver(extendedRegistrationSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      school: "",
      grade: "",
      city: "",
      region: "",
      programmingExperience: "",
      aiExperience: "",
      motivation: "",
      agreeTerms: false,
      agreePrivacy: false,
    },
  });

  const registrationMutation = useMutation({
    mutationFn: async (data: RegistrationFormData) => {
      const { agreeTerms, agreePrivacy, ...registrationData } = data;
      return await apiRequest("POST", "/api/registrations", registrationData);
    },
    onSuccess: () => {
      toast({
        title: "Registration Successful!",
        description: "Thank you for registering for MOAI 2026. We'll contact you with next steps.",
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Registration Failed",
        description: "Please check your information and try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: RegistrationFormData) => {
    registrationMutation.mutate(data);
  };

  return (
    <div className="pt-8">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-moroccan-red to-moroccan-green text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6" data-testid="register-hero-title">
            Register for MOAI 2026
          </h1>
          <p className="text-xl lg:text-2xl text-gray-200 mb-8 max-w-4xl mx-auto">
            Join Morocco's first AI Olympiad and represent your country on the international stage
          </p>
          <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-6 max-w-2xl mx-auto">
            <p className="text-lg font-medium mb-2">Registration Deadline</p>
            <p className="text-3xl font-bold">April 15, 2026</p>
          </div>
        </div>
      </section>

      {/* Registration Requirements */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-testid="requirements-title">
              Before You Register
            </h3>
            <p className="text-xl text-gray-600">Make sure you meet all requirements</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="text-center" data-testid="requirement-eligibility">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-moroccan-green rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="text-white text-2xl" />
                </div>
                <h4 className="font-bold text-lg mb-4">Eligibility</h4>
                <ul className="text-sm text-gray-600 space-y-2 text-left">
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 mt-0.5 h-4 w-4 text-moroccan-green flex-shrink-0" />
                    Age 15-19 years
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 mt-0.5 h-4 w-4 text-moroccan-green flex-shrink-0" />
                    Moroccan citizen/resident
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 mt-0.5 h-4 w-4 text-moroccan-green flex-shrink-0" />
                    Pre-university student
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="text-center" data-testid="requirement-skills">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-moroccan-red rounded-full flex items-center justify-center mx-auto mb-4">
                  <Code className="text-white text-2xl" />
                </div>
                <h4 className="font-bold text-lg mb-4">Skills</h4>
                <ul className="text-sm text-gray-600 space-y-2 text-left">
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 mt-0.5 h-4 w-4 text-moroccan-green flex-shrink-0" />
                    Basic programming knowledge
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 mt-0.5 h-4 w-4 text-moroccan-green flex-shrink-0" />
                    Strong math foundation
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 mt-0.5 h-4 w-4 text-moroccan-green flex-shrink-0" />
                    Interest in AI/ML
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="text-center" data-testid="requirement-documents">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-moroccan-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="text-white text-2xl" />
                </div>
                <h4 className="font-bold text-lg mb-4">Documents</h4>
                <ul className="text-sm text-gray-600 space-y-2 text-left">
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 mt-0.5 h-4 w-4 text-moroccan-green flex-shrink-0" />
                    Valid student ID
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 mt-0.5 h-4 w-4 text-moroccan-green flex-shrink-0" />
                    Academic transcripts
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 mt-0.5 h-4 w-4 text-moroccan-green flex-shrink-0" />
                    Parental consent (if under 18)
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-2xl">
                <UserPlus className="mr-3 text-moroccan-green" />
                MOAI 2026 Registration Form
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8" data-testid="registration-form">
                  {/* Personal Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center" data-testid="section-personal">
                      <User className="mr-2 text-moroccan-green" />
                      Personal Information
                    </h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>First Name *</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your first name" {...field} data-testid="input-firstname" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Last Name *</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your last name" {...field} data-testid="input-lastname" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address *</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="your.email@example.com" {...field} data-testid="input-email" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number *</FormLabel>
                            <FormControl>
                              <Input placeholder="+212 6XX XXX XXX" {...field} data-testid="input-phone" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  {/* Academic Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center" data-testid="section-academic">
                      <School className="mr-2 text-moroccan-red" />
                      Academic Information
                    </h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="school"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>School/Institution *</FormLabel>
                            <FormControl>
                              <Input placeholder="Name of your school" {...field} data-testid="input-school" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="grade"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Current Grade/Level *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-grade">
                                  <SelectValue placeholder="Select your grade" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {gradeOptions.map((grade) => (
                                  <SelectItem key={grade} value={grade} data-testid={`grade-${grade.replace(/\s+/g, '-').toLowerCase()}`}>
                                    {grade}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>City *</FormLabel>
                            <FormControl>
                              <Input placeholder="Your city" {...field} data-testid="input-city" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="region"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Region *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-region">
                                  <SelectValue placeholder="Select your region" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {moroccanRegions.map((region) => (
                                  <SelectItem key={region} value={region} data-testid={`region-${region.replace(/\s+/g, '-').toLowerCase()}`}>
                                    {region}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  {/* Technical Background */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center" data-testid="section-technical">
                      <Code className="mr-2 text-moroccan-gold" />
                      Technical Background
                    </h3>
                    <div className="space-y-6">
                      <FormField
                        control={form.control}
                        name="programmingExperience"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Programming Experience *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-programming-experience">
                                  <SelectValue placeholder="Select your programming level" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {programmingLevels.map((level) => (
                                  <SelectItem key={level} value={level} data-testid={`programming-${level.split(' ')[0].toLowerCase()}`}>
                                    {level}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="aiExperience"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>AI/Machine Learning Experience *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-ai-experience">
                                  <SelectValue placeholder="Select your AI experience level" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {aiExperienceLevels.map((level) => (
                                  <SelectItem key={level} value={level} data-testid={`ai-${level.split(' ')[0].toLowerCase()}`}>
                                    {level}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  {/* Motivation */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center" data-testid="section-motivation">
                      <FileText className="mr-2 text-dark-green" />
                      Motivation Statement
                    </h3>
                    <FormField
                      control={form.control}
                      name="motivation"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            Why do you want to participate in MOAI? *
                            <span className="text-sm text-gray-500 ml-2">(Minimum 50 words)</span>
                          </FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Describe your motivation for participating in MOAI, your interest in AI, your goals, and what you hope to achieve..."
                              className="min-h-[120px]"
                              {...field}
                              data-testid="textarea-motivation"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Terms and Conditions */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4" data-testid="section-terms">
                      Terms and Conditions
                    </h3>
                    <div className="space-y-4">
                      <FormField
                        control={form.control}
                        name="agreeTerms"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                data-testid="checkbox-terms"
                              />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                              <FormLabel className="text-sm">
                                I agree to the <a href="#" className="text-moroccan-red hover:underline">Terms and Conditions</a> *
                              </FormLabel>
                            </div>
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="agreePrivacy"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                data-testid="checkbox-privacy"
                              />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                              <FormLabel className="text-sm">
                                I agree to the <a href="#" className="text-moroccan-red hover:underline">Privacy Policy</a> *
                              </FormLabel>
                            </div>
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-6 border-t">
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-moroccan-red hover:bg-moroccan-red/90 text-white text-lg py-6"
                      disabled={registrationMutation.isPending}
                      data-testid="submit-registration"
                    >
                      <UserPlus className="mr-2 h-6 w-6" />
                      {registrationMutation.isPending ? "Submitting Registration..." : "Submit Registration"}
                    </Button>
                    
                    <div className="mt-4 flex items-start space-x-2 text-sm text-gray-600">
                      <AlertCircle className="h-4 w-4 text-moroccan-gold mt-0.5 flex-shrink-0" />
                      <p>
                        By submitting this form, you confirm that all information provided is accurate and complete. 
                        You will receive a confirmation email with next steps after successful registration.
                      </p>
                    </div>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
