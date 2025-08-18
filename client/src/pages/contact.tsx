import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLanguage } from "@/hooks/use-language";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { z } from "zod";
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, HelpCircle, Users } from "lucide-react";

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  type: z.enum(["general", "registration", "partnership", "media"]),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function Contact() {
  const { t } = useLanguage();
  const { toast } = useToast();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      type: "general",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      return await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Message Sent",
        description: "Thank you for your message. We'll get back to you soon!",
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    contactMutation.mutate(data);
  };

  return (
    <div className="pt-8">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-moroccan-green to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6" data-testid="contact-hero-title">
            {t('nav.contact')} Us
          </h1>
          <p className="text-xl lg:text-2xl text-gray-200 mb-8 max-w-4xl mx-auto">
            Get in touch with the MOAI team. We're here to help with any questions about the competition.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-testid="contact-info-title">
              Get in Touch
            </h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Have questions about MOAI? We're here to help you succeed in Morocco's AI Olympiad.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <Card className="text-center" data-testid="contact-card-email">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-moroccan-red rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="text-white text-2xl" />
                </div>
                <h4 className="font-bold text-lg mb-2">Email</h4>
                <p className="text-gray-600 text-sm mb-2">info@moai.ma</p>
                <p className="text-gray-600 text-sm">competition@moai.ma</p>
              </CardContent>
            </Card>

            <Card className="text-center" data-testid="contact-card-phone">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-moroccan-green rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="text-white text-2xl" />
                </div>
                <h4 className="font-bold text-lg mb-2">Phone</h4>
                <p className="text-gray-600 text-sm mb-2">+212 5 22 XX XX XX</p>
                <p className="text-gray-600 text-sm">Mon-Fri 9AM-5PM</p>
              </CardContent>
            </Card>

            <Card className="text-center" data-testid="contact-card-address">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-moroccan-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="text-white text-2xl" />
                </div>
                <h4 className="font-bold text-lg mb-2">Office</h4>
                <p className="text-gray-600 text-sm mb-2">Rabat, Morocco</p>
                <p className="text-gray-600 text-sm">Ministry of Education</p>
              </CardContent>
            </Card>

            <Card className="text-center" data-testid="contact-card-hours">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-dark-green rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="text-white text-2xl" />
                </div>
                <h4 className="font-bold text-lg mb-2">Hours</h4>
                <p className="text-gray-600 text-sm mb-2">Monday - Friday</p>
                <p className="text-gray-600 text-sm">9:00 AM - 5:00 PM</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-testid="contact-form-title">
              Send us a Message
            </h3>
            <p className="text-xl text-gray-600">
              Fill out the form below and we'll get back to you as soon as possible.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageSquare className="mr-2 text-moroccan-green" />
                Contact Form
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="contact-form">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="Your full name" {...field} data-testid="input-name" />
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
                  </div>

                  <FormField
                    control={form.control}
                    name="type"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Inquiry Type *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-inquiry-type">
                              <SelectValue placeholder="Select inquiry type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="general" data-testid="type-general">General Information</SelectItem>
                            <SelectItem value="registration" data-testid="type-registration">Registration Help</SelectItem>
                            <SelectItem value="partnership" data-testid="type-partnership">Partnership Opportunities</SelectItem>
                            <SelectItem value="media" data-testid="type-media">Media Inquiries</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Subject *</FormLabel>
                        <FormControl>
                          <Input placeholder="Brief subject of your message" {...field} data-testid="input-subject" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message *</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Please provide details about your inquiry..."
                            className="min-h-[120px]"
                            {...field}
                            data-testid="textarea-message"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-moroccan-red hover:bg-moroccan-red/90 text-white"
                    disabled={contactMutation.isPending}
                    data-testid="submit-contact-form"
                  >
                    <Send className="mr-2 h-5 w-5" />
                    {contactMutation.isPending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-testid="faq-title">
              Frequently Asked Questions
            </h3>
            <p className="text-xl text-gray-600">
              Quick answers to common questions about MOAI
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card data-testid="faq-eligibility">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <HelpCircle className="mr-2 text-moroccan-green" />
                  Who can participate?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  MOAI is open to all pre-university students (ages 15-19) who are Moroccan citizens 
                  or residents studying in Morocco, with basic programming knowledge and strong mathematical foundations.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="faq-registration">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="mr-2 text-moroccan-red" />
                  How do I register?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Registration is available through our online form from March 1 - April 15, 2026. 
                  You'll need to provide academic information, programming experience, and motivation statement.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="faq-preparation">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MessageSquare className="mr-2 text-moroccan-gold" />
                  How should I prepare?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We provide comprehensive preparation materials including syllabus, practice problems, 
                  video tutorials, and community forums. Focus on AI fundamentals, Python programming, and mathematics.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="faq-cost">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="mr-2 text-dark-green" />
                  Is there a registration fee?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  No, MOAI participation is completely free. This includes registration, all competition rounds, 
                  training materials, and for finalists, training for the international competition.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
