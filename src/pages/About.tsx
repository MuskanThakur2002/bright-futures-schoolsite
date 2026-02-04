import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Target, Eye, Heart, Users, Award, BookOpen, ArrowRight } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Excellence",
    description: "We strive for excellence in everything we do, from academics to extracurricular activities.",
  },
  {
    icon: Heart,
    title: "Integrity",
    description: "We uphold the highest standards of honesty, ethics, and moral character.",
  },
  {
    icon: Users,
    title: "Respect",
    description: "We foster a culture of mutual respect, inclusivity, and appreciation for diversity.",
  },
  {
    icon: BookOpen,
    title: "Innovation",
    description: "We embrace new ideas and creative approaches to learning and problem-solving.",
  },
];

const stats = [
  { number: "30+", label: "Years of Excellence" },
  { number: "2,500+", label: "Students Enrolled" },
  { number: "150+", label: "Qualified Teachers" },
  { number: "98%", label: "Graduation Rate" },
];

const About = () => {
  return (
    <Layout>
      <PageHeader
        title="About Us"
        subtitle="Learn about our history, mission, and commitment to educational excellence."
        breadcrumb="About Us"
      />

      {/* Our Story Section */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="decoration-line mb-6" />
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 1995, Bright Future Academy began with a simple yet powerful vision: 
                  to provide every child with access to quality education that nurtures both 
                  academic excellence and character development.
                </p>
                <p>
                  What started as a small school with just 50 students has grown into one of 
                  the region's most respected educational institutions, serving over 2,500 
                  students from primary through secondary levels.
                </p>
                <p>
                  Over the past three decades, we have remained committed to our founding 
                  principles while continuously evolving our teaching methods to meet the 
                  changing needs of modern education.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-muted overflow-hidden shadow-lg">
                <div className="w-full h-full bg-gradient-to-br from-secondary/20 to-primary/20 flex items-center justify-center">
                  <div className="text-center p-8">
                    <Award className="w-16 h-16 text-secondary mx-auto mb-4" />
                    <p className="text-lg font-heading font-semibold text-foreground">
                      Celebrating 30 Years of Excellence
                    </p>
                    <p className="text-muted-foreground text-sm mt-2">1995 - 2025</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-muted/50">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card rounded-2xl p-8 card-hover">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <Target className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To provide a nurturing and stimulating learning environment where every student 
                is empowered to achieve their full potential, develop critical thinking skills, 
                and become responsible, compassionate citizens of the world.
              </p>
            </div>
            <div className="bg-card rounded-2xl p-8 card-hover">
              <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center mb-6">
                <Eye className="h-7 w-7 text-secondary" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-foreground mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be a leading educational institution recognized for academic excellence, 
                innovative teaching practices, and the development of well-rounded individuals 
                who are prepared to lead and succeed in an ever-changing global society.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="text-center mb-12">
            <div className="decoration-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Our Core Values
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do at Bright Future Academy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div key={value.title} className="text-center p-6">
                <div className="w-16 h-16 rounded-2xl bg-school-amber/10 flex items-center justify-center mx-auto mb-5">
                  <value.icon className="h-8 w-8 text-school-amber" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="hero-gradient hero-pattern py-16 md:py-20">
        <div className="container-wide">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-2">
                  {stat.number}
                </p>
                <p className="text-primary-foreground/80 text-sm font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="bg-muted rounded-3xl p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">
              Want to Learn More?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Schedule a campus visit to experience our facilities firsthand and meet our 
              dedicated faculty members.
            </p>
            <Button variant="default" size="lg" asChild>
              <Link to="/contact">
                Schedule a Visit
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
