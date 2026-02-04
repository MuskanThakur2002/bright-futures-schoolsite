import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, BookOpen, Shield, Award, Calendar, ChevronRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import heroImage from "@/assets/hero-students.jpg";

// Highlight cards data
const highlights = [
  {
    icon: Users,
    title: "Experienced Teachers",
    description: "Our qualified and dedicated faculty brings years of expertise to nurture every student's potential.",
  },
  {
    icon: BookOpen,
    title: "Quality Education",
    description: "Comprehensive curriculum designed to develop critical thinking and practical skills for the future.",
  },
  {
    icon: Shield,
    title: "Safe Environment",
    description: "State-of-the-art security and caring staff ensure your child's safety and well-being at all times.",
  },
  {
    icon: Award,
    title: "Excellence in Results",
    description: "Consistently outstanding academic achievements and holistic development of our students.",
  },
];

// Announcements data
const announcements = [
  {
    date: "Feb 10, 2026",
    title: "Spring Semester Registration Open",
    description: "Admissions for the 2026-27 academic year are now open. Apply before March 15th for early bird benefits.",
    type: "Admission",
  },
  {
    date: "Feb 05, 2026",
    title: "Annual Sports Day",
    description: "Join us for our Annual Sports Day celebration on February 20th. All parents are welcome!",
    type: "Event",
  },
  {
    date: "Feb 01, 2026",
    title: "Parent-Teacher Meeting",
    description: "PTM scheduled for February 25th. Check the portal for your appointment slot.",
    type: "Notice",
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Students at Bright Future Academy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60" />
          <div className="absolute inset-0 hero-pattern opacity-50" />
        </div>

        {/* Content */}
        <div className="container-wide relative z-10 py-20 md:py-32">
          <div className="max-w-3xl">
            <p className="text-school-amber font-medium mb-4 animate-fade-in">
              Welcome to Bright Future Academy
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold text-primary-foreground leading-tight mb-6 animate-slide-up">
              Shaping Tomorrow's{" "}
              <span className="text-school-amber">Leaders</span> Today
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed mb-8 max-w-2xl animate-slide-up delay-100">
              Providing excellence in education since 1995. We nurture young minds 
              with knowledge, values, and skills to succeed in an ever-changing world.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up delay-200">
              <Button variant="accent" size="xl" asChild>
                <Link to="/admissions">
                  Apply Now
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <Link to="/about">Learn More About Us</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Decorative wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
            preserveAspectRatio="none"
          >
            <path
              d="M0 120V60C360 100 720 20 1080 60C1260 80 1380 90 1440 80V120H0Z"
              fill="hsl(var(--background))"
            />
          </svg>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center">
            <div className="decoration-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
              A Legacy of Educational Excellence
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              For over 30 years, Bright Future Academy has been a beacon of academic excellence 
              and character development. Our holistic approach to education ensures that every 
              student receives personalized attention while developing the skills, knowledge, 
              and values needed to thrive in the modern world.
            </p>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="section-padding bg-muted/50">
        <div className="container-wide">
          <div className="text-center mb-12">
            <div className="decoration-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Why Choose Bright Future Academy?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We combine traditional values with modern teaching methods to provide 
              the best educational experience for your child.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className={`bg-card rounded-2xl p-6 card-hover animate-slide-up delay-${(index + 1) * 100}`}
              >
                <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center mb-5">
                  <item.icon className="h-7 w-7 text-secondary" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Announcements Section */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <div className="decoration-line mb-6" />
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-2">
                Latest Announcements
              </h2>
              <p className="text-muted-foreground">
                Stay updated with the latest news and events at our school.
              </p>
            </div>
            <Link
              to="/contact"
              className="text-secondary font-medium flex items-center gap-1 hover:gap-2 transition-all"
            >
              View All News
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {announcements.map((item, index) => (
              <article
                key={item.title}
                className={`bg-card rounded-2xl overflow-hidden card-hover animate-slide-up delay-${(index + 1) * 100}`}
              >
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                      item.type === "Admission" 
                        ? "bg-school-amber/10 text-school-amber" 
                        : item.type === "Event"
                        ? "bg-secondary/10 text-secondary"
                        : "bg-primary/10 text-primary"
                    }`}>
                      {item.type}
                    </span>
                    <span className="text-muted-foreground text-sm flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {item.date}
                    </span>
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="hero-gradient hero-pattern relative py-20 md:py-28">
        <div className="container-wide relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary-foreground mb-6">
              Ready to Join Our Family?
            </h2>
            <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
              Give your child the gift of quality education. Admissions for the 2026-27 
              academic year are now open. Limited seats available!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="accent" size="xl" asChild>
                <Link to="/admissions">
                  Start Application
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
