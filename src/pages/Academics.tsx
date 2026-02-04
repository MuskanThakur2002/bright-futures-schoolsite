import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { GraduationCap, BookMarked, Users, Clock, ChevronRight, ArrowRight } from "lucide-react";

const primaryProgram = {
  grades: "Kindergarten to Grade 5",
  ageGroup: "Ages 4-11",
  description: "Our primary program focuses on building strong foundations in literacy, numeracy, and critical thinking through engaging, hands-on learning experiences.",
  subjects: ["English Language Arts", "Mathematics", "Science", "Social Studies", "Art & Music", "Physical Education"],
};

const secondaryProgram = {
  grades: "Grade 6 to Grade 12",
  ageGroup: "Ages 11-18",
  description: "Our secondary program prepares students for higher education and beyond with rigorous academics, specialized courses, and comprehensive college counseling.",
  subjects: ["Advanced Mathematics", "Sciences (Physics, Chemistry, Biology)", "Literature & Languages", "History & Geography", "Computer Science", "Electives & AP Courses"],
};

const features = [
  {
    icon: GraduationCap,
    title: "Expert Faculty",
    description: "Our teachers are highly qualified professionals with years of experience in their respective fields.",
  },
  {
    icon: BookMarked,
    title: "Comprehensive Curriculum",
    description: "We follow a nationally recognized curriculum enhanced with international best practices.",
  },
  {
    icon: Users,
    title: "Small Class Sizes",
    description: "Maximum 25 students per class ensures personalized attention for every learner.",
  },
  {
    icon: Clock,
    title: "Extended Learning",
    description: "After-school programs, tutoring, and enrichment activities complement regular classes.",
  },
];

const Academics = () => {
  return (
    <Layout>
      <PageHeader
        title="Academics"
        subtitle="Discover our comprehensive academic programs designed to nurture every student's potential."
        breadcrumb="Academics"
      />

      {/* Overview Section */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="decoration-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
              Academic Excellence at Every Level
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Our academic programs are designed to challenge students, foster curiosity, 
              and develop the skills needed for success in higher education and beyond. 
              We offer both primary and secondary education with a focus on holistic development.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="bg-card rounded-2xl p-6 card-hover">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Primary School Section */}
      <section id="primary" className="section-padding bg-muted/50">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-school-amber/10 text-school-amber text-sm font-medium mb-4">
                Primary School
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
                {primaryProgram.grades}
              </h2>
              <p className="text-muted-foreground mb-2">{primaryProgram.ageGroup}</p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {primaryProgram.description}
              </p>
              <div className="mb-8">
                <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
                  Core Subjects
                </h4>
                <ul className="grid grid-cols-2 gap-2">
                  {primaryProgram.subjects.map((subject) => (
                    <li key={subject} className="flex items-center gap-2 text-muted-foreground text-sm">
                      <ChevronRight className="h-4 w-4 text-secondary" />
                      {subject}
                    </li>
                  ))}
                </ul>
              </div>
              <Button variant="default" asChild>
                <Link to="/admissions">
                  Apply for Primary
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-school-amber/20 to-school-teal/20 flex items-center justify-center shadow-lg">
                <div className="text-center p-8">
                  <div className="w-20 h-20 rounded-2xl bg-school-amber/20 flex items-center justify-center mx-auto mb-4">
                    <BookMarked className="w-10 h-10 text-school-amber" />
                  </div>
                  <p className="text-lg font-heading font-semibold text-foreground">
                    Building Strong Foundations
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Secondary School Section */}
      <section id="secondary" className="section-padding bg-background">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center shadow-lg">
                <div className="text-center p-8">
                  <div className="w-20 h-20 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <GraduationCap className="w-10 h-10 text-primary" />
                  </div>
                  <p className="text-lg font-heading font-semibold text-foreground">
                    Preparing Future Leaders
                  </p>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                Secondary School
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
                {secondaryProgram.grades}
              </h2>
              <p className="text-muted-foreground mb-2">{secondaryProgram.ageGroup}</p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {secondaryProgram.description}
              </p>
              <div className="mb-8">
                <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
                  Academic Tracks
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {secondaryProgram.subjects.map((subject) => (
                    <li key={subject} className="flex items-center gap-2 text-muted-foreground text-sm">
                      <ChevronRight className="h-4 w-4 text-secondary" />
                      {subject}
                    </li>
                  ))}
                </ul>
              </div>
              <Button variant="default" asChild>
                <Link to="/admissions">
                  Apply for Secondary
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="hero-gradient hero-pattern py-16 md:py-20">
        <div className="container-wide text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Ready to Begin Your Journey?
          </h2>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-8">
            Contact us to learn more about our academic programs and how we can help 
            your child reach their full potential.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="accent" size="lg" asChild>
              <Link to="/contact">Contact Us</Link>
            </Button>
            <Button variant="heroOutline" size="lg" asChild>
              <Link to="/admissions">View Admissions</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Academics;
