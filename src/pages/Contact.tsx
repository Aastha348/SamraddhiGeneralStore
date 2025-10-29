import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock, MessageSquare } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100, "Name must be less than 100 characters"),
  contact: z.string().trim().min(10, "Please enter a valid email or phone number").max(255, "Contact info is too long"),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(1000, "Message must be less than 1000 characters")
});

const feedbackSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100, "Name must be less than 100 characters"),
  feedback: z.string().trim().min(10, "Feedback must be at least 10 characters").max(500, "Feedback must be less than 500 characters")
});

const Contact = () => {
  const { toast } = useToast();
  const [contactForm, setContactForm] = useState({ name: "", contact: "", message: "" });
  const [feedbackForm, setFeedbackForm] = useState({ name: "", feedback: "" });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const validated = contactSchema.parse(contactForm);
      
      // Create WhatsApp message
      const whatsappMessage = `*New Contact Form Submission*%0A%0AName: ${encodeURIComponent(validated.name)}%0AContact: ${encodeURIComponent(validated.contact)}%0AMessage: ${encodeURIComponent(validated.message)}`;
      const whatsappUrl = `https://wa.me/916267639192?text=${whatsappMessage}`;
      
      // Open WhatsApp
      window.open(whatsappUrl, '_blank');
      
      toast({
        title: "Message Sent!",
        description: "We'll get back to you soon via WhatsApp.",
      });
      
      setContactForm({ name: "", contact: "", message: "" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: "Validation Error",
          description: error.errors[0].message,
          variant: "destructive",
        });
      }
    }
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const validated = feedbackSchema.parse(feedbackForm);
      
      // Create WhatsApp message
      const whatsappMessage = `*New Feedback*%0A%0AName: ${encodeURIComponent(validated.name)}%0AFeedback: ${encodeURIComponent(validated.feedback)}`;
      const whatsappUrl = `https://wa.me/916267639192?text=${whatsappMessage}`;
      
      // Open WhatsApp
      window.open(whatsappUrl, '_blank');
      
      toast({
        title: "Feedback Submitted!",
        description: "Thank you for your valuable feedback.",
      });
      
      setFeedbackForm({ name: "", feedback: "" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: "Validation Error",
          description: error.errors[0].message,
          variant: "destructive",
        });
      }
    }
  };

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We'd love to hear from you. Send us a message or visit our store!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Contact Information */}
          <div className="space-y-6 animate-fade-in">
            <Card className="shadow-elegant">
              <CardContent className="p-6 space-y-6">
                <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Address</h3>
                    <p className="text-muted-foreground">
                      Kavelu karkhana-Neelganga,ujaain<br />
                      Madhya Pradesh, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Phone</h3>
                    <a href="tel:+919876543210" className="text-muted-foreground hover:text-primary transition-colors">
                      +91 6267639192
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Email</h3>
                    <a href="mailto:contact@aasthastore.in" className="text-muted-foreground hover:text-primary transition-colors">
                      aashthar643@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Business Hours</h3>
                    <p className="text-muted-foreground">
                      Monday - Saturday: 9:00 AM - 8:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>

                <Button className="w-full" size="lg" asChild>
                  <a href="https://wa.me/916267639192" target="_blank" rel="noopener noreferrer">
                    <MessageSquare className="mr-2 h-5 w-5" />
                    Chat on WhatsApp
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="shadow-elegant animate-fade-in">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="Enter your name"
                    required
                    maxLength={100}
                  />
                </div>
                <div>
                  <Label htmlFor="contact">Email or Phone *</Label>
                  <Input
                    id="contact"
                    value={contactForm.contact}
                    onChange={(e) => setContactForm({ ...contactForm, contact: e.target.value })}
                    placeholder="Enter your email or phone number"
                    required
                    maxLength={255}
                  />
                </div>
                <div>
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="How can we help you?"
                    rows={5}
                    required
                    maxLength={1000}
                  />
                </div>
                <Button type="submit" className="w-full" size="lg">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Map */}
        <Card className="mb-12 overflow-hidden shadow-elegant animate-fade-in">
          <CardContent className="p-0">
            <div className="relative h-[400px] bg-accent">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3667.9876543210!2d77.2345678!3d23.1234567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDA3JzI0LjQiTiA3N8KwMTQnMDQuNCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Samraddhi General'Store Location"
              />
            </div>
          </CardContent>
        </Card>

        {/* Feedback Form */}
        <Card className="max-w-2xl mx-auto shadow-elegant animate-scale-in">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-4">Share Your Feedback</h2>
            <p className="text-muted-foreground mb-6">
              Your opinion matters! Help us serve you better by sharing your experience.
            </p>
            <form onSubmit={handleFeedbackSubmit} className="space-y-4">
              <div>
                <Label htmlFor="feedback-name">Your Name *</Label>
                <Input
                  id="feedback-name"
                  value={feedbackForm.name}
                  onChange={(e) => setFeedbackForm({ ...feedbackForm, name: e.target.value })}
                  placeholder="Enter your name"
                  required
                  maxLength={100}
                />
              </div>
              <div>
                <Label htmlFor="feedback">Your Feedback *</Label>
                <Textarea
                  id="feedback"
                  value={feedbackForm.feedback}
                  onChange={(e) => setFeedbackForm({ ...feedbackForm, feedback: e.target.value })}
                  placeholder="Tell us about your experience..."
                  rows={4}
                  required
                  maxLength={500}
                />
              </div>
              <Button type="submit" className="w-full" size="lg">
                Submit Feedback
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Contact;
