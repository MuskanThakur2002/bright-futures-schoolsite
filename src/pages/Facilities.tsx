import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import {
  Building2,
  FlaskConical,
  BookOpen,
  Monitor,
  Dumbbell,
  Music,
  Utensils,
  Bus,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

const facilities = [
  {
    icon: Building2,
    title: "Modern Classrooms",
    description: "Spacious, air-conditioned classrooms equipped with smart boards, projectors, and ergonomic furniture designed for optimal learning.",
    features: ["Smart Interactive Boards", "Air Conditioning", "Natural Lighting", "Ergonomic Seating"],
  },
  {
    icon: FlaskConical,
    title: "Science Laboratories",
    description: "Fully equipped Physics, Chemistry, and Biology labs with modern instruments and safety equipment for hands-on experiments.",
    features: ["Physics Lab", "Chemistry Lab", "Biology Lab", "Safety Equipment"],
  },
  {
    icon: Monitor,
    title: "Computer Labs",
    description: "State-of-the-art computer labs with the latest hardware and software, high-speed internet, and dedicated programming stations.",
    features: ["Latest Computers", "High-Speed Internet", "Programming Tools", "Digital Learning"],
  },
  {
    icon: BookOpen,
    title: "Library & Media Center",
    description: "Extensive collection of books, journals, and digital resources in a quiet, inspiring environment for reading and research.",
    features: ["20,000+ Books", "Digital Resources", "Study Rooms", "Reading Lounge"],
  },
  {
    icon: Dumbbell,
    title: "Sports Complex",
    description: "Multi-purpose sports facilities including indoor and outdoor courts, swimming pool, and fitness center.",
    features: ["Basketball Courts", "Swimming Pool", "Football Field", "Fitness Center"],
  },
  {
    icon: Music,
    title: "Arts & Music Studio",
    description: "Dedicated spaces for visual arts, music practice, and performances with professional-grade equipment and instruments.",
    features: ["Art Studio", "Music Rooms", "Auditorium", "Practice Spaces"],
  },
  {
    icon: Utensils,
    title: "Cafeteria",
    description: "Clean, spacious cafeteria serving nutritious meals prepared by professional chefs with attention to dietary requirements.",
    features: ["Healthy Meals", "Vegetarian Options", "Clean Kitchen", "Dining Hall"],
  },
  {
    icon: Bus,
    title: "Transportation",
    description: "Safe and reliable school bus service covering major routes with GPS tracking and trained drivers.",
    features: ["GPS Tracking", "Trained Drivers", "Multiple Routes", "Safety Features"],
  },
];

const Facilities = () => {
  return (
    <Layout>
      <PageHeader
        title="Our Facilities"
        subtitle="World-class infrastructure designed to support holistic learning and development."
        breadcrumb="Facilities"
      />

      {/* Overview */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="decoration-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
              Learning Spaces That Inspire
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Our campus features modern facilities designed to provide students with the 
              best possible learning environment. From high-tech classrooms to extensive 
              sports facilities, we have everything needed for comprehensive education.
            </p>
          </div>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="section-padding bg-muted/50 pt-0">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {facilities.map((facility) => (
              <div key={facility.title} className="bg-card rounded-2xl overflow-hidden card-hover">
                <div className="p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                      <facility.icon className="h-7 w-7 text-secondary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                        {facility.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {facility.description}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {facility.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-secondary shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Tour CTA */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl p-8 md:p-12">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">
                  Experience Our Campus
                </h2>
                <p className="text-muted-foreground mb-6">
                  The best way to appreciate our facilities is to see them in person. 
                  Schedule a campus tour and let us show you why Bright Future Academy 
                  is the perfect choice for your child's education.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3 text-foreground">
                    <CheckCircle className="h-5 w-5 text-secondary" />
                    Guided tours available Monday-Friday
                  </li>
                  <li className="flex items-center gap-3 text-foreground">
                    <CheckCircle className="h-5 w-5 text-secondary" />
                    Meet our faculty and staff
                  </li>
                  <li className="flex items-center gap-3 text-foreground">
                    <CheckCircle className="h-5 w-5 text-secondary" />
                    Experience a day in the life of a student
                  </li>
                </ul>
                <Button variant="default" size="lg" asChild>
                  <Link to="/contact">
                    Schedule a Tour
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <div className="relative">
                <div className="aspect-video rounded-2xl bg-gradient-to-br from-secondary/20 to-primary/20 flex items-center justify-center">
                  <div className="text-center p-8">
                    <Building2 className="w-16 h-16 text-secondary mx-auto mb-4" />
                    <p className="text-lg font-heading font-semibold text-foreground">
                      10-Acre Campus
                    </p>
                    <p className="text-muted-foreground text-sm mt-2">
                      State-of-the-art infrastructure
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="hero-gradient hero-pattern py-16 md:py-20">
        <div className="container-wide text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Ready to Join Us?
          </h2>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-8">
            Give your child access to world-class facilities and the best learning environment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="accent" size="lg" asChild>
              <Link to="/admissions">Apply Now</Link>
            </Button>
            <Button variant="heroOutline" size="lg" asChild>
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Facilities;
