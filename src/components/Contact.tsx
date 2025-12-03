import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Linkedin, Github, Instagram, MapPin, Send } from "lucide-react";
import { useState, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import emailjs from '@emailjs/browser';
import { z } from 'zod';

// EmailJS Configuration
const EMAILJS_SERVICE_ID = 'service_fsp8ara';
const EMAILJS_TEMPLATE_ID = 'template_xhc1ylw';
const EMAILJS_PUBLIC_KEY = 'Q2jpWqwyY4Pbw8h2y';

// Security: Rate limiting configuration
const RATE_LIMIT_WINDOW = 60000; // 1 minute
const MAX_SUBMISSIONS = 3; // Max 3 submissions per minute

// Security: Input validation schema using zod
const contactFormSchema = z.object({
  name: z.string()
    .trim()
    .min(1, "Name is required")
    .max(100, "Name must be less than 100 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Name contains invalid characters"),
  email: z.string()
    .trim()
    .email("Invalid email address")
    .max(255, "Email must be less than 255 characters")
    .toLowerCase(),
  message: z.string()
    .trim()
    .min(1, "Message is required")
    .max(1000, "Message must be less than 1000 characters")
    .refine(val => val.replace(/\s/g, '').length > 0, "Message cannot be empty")
});

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Security: Rate limiting tracking
  const submissionTimestamps = useRef<number[]>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Security: Rate limiting check
    const now = Date.now();
    submissionTimestamps.current = submissionTimestamps.current.filter(
      timestamp => now - timestamp < RATE_LIMIT_WINDOW
    );
    
    if (submissionTimestamps.current.length >= MAX_SUBMISSIONS) {
      toast({
        title: "Too Many Requests",
        description: "Please wait a moment before submitting again. Maximum 3 submissions per minute.",
        variant: "destructive"
      });
      return;
    }
    
    setIsSubmitting(true);

    try {
      // Security: Schema validation with zod
      const validatedData = contactFormSchema.parse({
        name: formData.name,
        email: formData.email,
        message: formData.message
      });

      // Security: Sanitize and prepare data for EmailJS
      const templateParams = {
        from_name: validatedData.name,
        from_email: validatedData.email,
        message: validatedData.message
      };

      // Security: Track submission for rate limiting
      submissionTimestamps.current.push(now);

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );

      toast({
        title: "Message Sent!",
        description: "Thank you for reaching out. I'll get back to you soon!",
      });

      // Reset form
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      // Security: Remove detailed error logging in production
      if (import.meta.env.DEV) {
        console.error('Form submission error:', error);
      }
      
      // Handle zod validation errors
      if (error instanceof z.ZodError) {
        const firstError = error.errors[0];
        toast({
          title: "Validation Error",
          description: firstError.message,
          variant: "destructive"
        });
      } else {
        toast({
          title: "Error",
          description: "Failed to send message. Please try again or contact me directly via email.",
          variant: "destructive"
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] animate-float-slow" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[120px] animate-float" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 sm:mb-14 md:mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent bg-[length:200%_200%] animate-gradient px-4">
            Get In Touch
          </h2>
          <div className="w-20 sm:w-24 h-1.5 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full animate-pulse" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-6 sm:space-y-8 animate-slide-in-left">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-foreground">Let's Connect</h3>
              <p className="text-muted-foreground leading-relaxed mb-6 sm:mb-8 text-base sm:text-lg">
                I'm always interested in hearing about new projects and opportunities. 
                Whether you have a question or just want to say hi, feel free to reach out!
              </p>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <a 
                href="mailto:gauravvmca26@ipsacademy.org"
                className="flex items-start gap-3 sm:gap-4 group hover:translate-x-2 transition-all duration-300 cursor-pointer active:scale-[0.98]"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg box-glow">
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1 sm:mb-2 text-base sm:text-lg">Email</h4>
                  <span className="text-muted-foreground group-hover:text-primary transition-colors text-sm sm:text-base break-all">
                    
                  </span>
                </div>
              </a>

              <a 
                href="https://linkedin.com/in/gaurav8303"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 sm:gap-4 group hover:translate-x-2 transition-all duration-300 cursor-pointer active:scale-[0.98]"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg box-glow">
                  <Linkedin className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1 sm:mb-2 text-base sm:text-lg">LinkedIn</h4>
                  <span className="text-muted-foreground group-hover:text-primary transition-colors text-sm sm:text-base break-all">
                    
                  </span>
                </div>
              </a>

              <a 
                href="https://github.com/gaurav8303"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 sm:gap-4 group hover:translate-x-2 transition-all duration-300 cursor-pointer active:scale-[0.98]"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg box-glow">
                  <Github className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1 sm:mb-2 text-base sm:text-lg">GitHub</h4>
                  <span className="text-muted-foreground group-hover:text-primary transition-colors text-sm sm:text-base break-all">
                   
                  </span>
                </div>
              </a>

              <a 
                href="https://www.instagram.com/thenameisgauravvishwakarma/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 sm:gap-4 group hover:translate-x-2 transition-all duration-300 cursor-pointer active:scale-[0.98]"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg box-glow">
                  <Instagram className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1 sm:mb-2 text-base sm:text-lg">Instagram</h4>
                  <span className="text-muted-foreground group-hover:text-primary transition-colors text-sm sm:text-base break-all">
                    
                  </span>
                </div>
              </a>

              <div className="flex items-start gap-3 sm:gap-4 group transition-all duration-300">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0 transition-transform duration-300 shadow-lg box-glow">
                  <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1 sm:mb-2 text-base sm:text-lg">Location</h4>
                  <p className="text-muted-foreground text-sm sm:text-base">Indore, M.P ,India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card/80 backdrop-blur-sm rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-xl border border-primary/20 animate-slide-in-right box-glow-hover">
            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
              <div>
                <label htmlFor="name" className="block text-xs sm:text-sm font-bold text-foreground mb-2 sm:mb-3 uppercase tracking-wider">
                  Name
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="h-11 sm:h-12 bg-background/50 border-2 border-border focus:border-primary transition-colors text-sm sm:text-base"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs sm:text-sm font-bold text-foreground mb-2 sm:mb-3 uppercase tracking-wider">
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  className="h-11 sm:h-12 bg-background/50 border-2 border-border focus:border-primary transition-colors text-sm sm:text-base"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs sm:text-sm font-bold text-foreground mb-2 sm:mb-3 uppercase tracking-wider">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your message..."
                  rows={5}
                  className="bg-background/50 border-2 border-border focus:border-primary transition-colors resize-none text-sm sm:text-base"
                  required
                />
              </div>

              <Button type="submit" disabled={isSubmitting} className="w-full h-12 sm:h-14 text-sm sm:text-base font-bold gap-2 hover:scale-105 transition-all duration-300 box-glow" size="lg">
                <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
