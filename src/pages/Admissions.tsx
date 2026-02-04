import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { 
  FileText, 
  CalendarCheck, 
  CreditCard, 
  CheckCircle, 
  ArrowRight,
  Download,
  Phone,
  Mail 
} from "lucide-react";

const admissionSteps = [
  {
    step: 1,
    icon: FileText,
    title: "Submit Application",
    description: "Complete the online application form with required documents including birth certificate, previous academic records, and photographs.",
  },
  {
    step: 2,
    icon: CalendarCheck,
    title: "Schedule Assessment",
    description: "Schedule an entrance assessment and interview with our admissions team. Assessments are age-appropriate and stress-free.",
  },
  {
    step: 3,
    icon: CheckCircle,
    title: "Receive Decision",
    description: "Admission decisions are communicated within 2 weeks. Successful applicants receive an offer letter with next steps.",
  },
  {
    step: 4,
    icon: CreditCard,
    title: "Complete Enrollment",
    description: "Pay the enrollment fee and submit remaining documents to secure your child's place in our school.",
  },
];

const requirements = [
  "Completed application form",
  "Birth certificate (original and copy)",
  "Previous academic records/transcripts",
  "Passport-sized photographs (4)",
  "Immunization records",
  "Transfer certificate (if applicable)",
  "Parent/Guardian ID proof",
];

const feeStructure = [
  { level: "Kindergarten", annual: "$4,500", admission: "$500" },
  { level: "Primary (Grades 1-5)", annual: "$5,500", admission: "$500" },
  { level: "Middle School (Grades 6-8)", annual: "$6,500", admission: "$600" },
  { level: "High School (Grades 9-12)", annual: "$7,500", admission: "$600" },
];

const Admissions = () => {
  return (
    <Layout>
      <PageHeader
        title="Admissions"
        subtitle="Join our community of learners. Start your application today."
        breadcrumb="Admissions"
      />

      {/* Application Timeline */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="text-center mb-16">
            <div className="decoration-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Admission Process
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our streamlined admission process makes it easy for families to join our school community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {admissionSteps.map((item) => (
              <div key={item.step} className="relative">
                <div className="bg-card rounded-2xl p-6 card-hover h-full">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-bold text-lg">
                      {item.step}
                    </div>
                    <item.icon className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
                {item.step < 4 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <ArrowRight className="h-6 w-6 text-muted-foreground/30" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="accent" size="lg" asChild>
              <Link to="/contact">
                Start Application
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="section-padding bg-muted/50">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Requirements */}
            <div>
              <div className="decoration-line mb-6" />
              <h2 className="text-3xl font-heading font-bold text-foreground mb-6">
                Required Documents
              </h2>
              <p className="text-muted-foreground mb-6">
                Please prepare the following documents for your application:
              </p>
              <ul className="space-y-3">
                {requirements.map((req) => (
                  <li key={req} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-secondary mt-0.5 shrink-0" />
                    <span className="text-foreground">{req}</span>
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="mt-8" asChild>
                <a href="#" download>
                  <Download className="h-4 w-4" />
                  Download Checklist
                </a>
              </Button>
            </div>

            {/* Important Dates */}
            <div>
              <div className="decoration-line mb-6" />
              <h2 className="text-3xl font-heading font-bold text-foreground mb-6">
                Important Dates 2026-27
              </h2>
              <div className="bg-card rounded-2xl p-6 shadow-card">
                <ul className="space-y-4">
                  <li className="flex justify-between items-center pb-4 border-b border-border">
                    <div>
                      <p className="font-medium text-foreground">Applications Open</p>
                      <p className="text-sm text-muted-foreground">Early admission period begins</p>
                    </div>
                    <span className="text-secondary font-semibold">Feb 1, 2026</span>
                  </li>
                  <li className="flex justify-between items-center pb-4 border-b border-border">
                    <div>
                      <p className="font-medium text-foreground">Early Bird Deadline</p>
                      <p className="text-sm text-muted-foreground">10% discount on admission fee</p>
                    </div>
                    <span className="text-secondary font-semibold">Mar 15, 2026</span>
                  </li>
                  <li className="flex justify-between items-center pb-4 border-b border-border">
                    <div>
                      <p className="font-medium text-foreground">Regular Deadline</p>
                      <p className="text-sm text-muted-foreground">Final deadline for applications</p>
                    </div>
                    <span className="text-secondary font-semibold">May 31, 2026</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <div>
                      <p className="font-medium text-foreground">Academic Session Begins</p>
                      <p className="text-sm text-muted-foreground">First day of school</p>
                    </div>
                    <span className="text-secondary font-semibold">Aug 15, 2026</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="text-center mb-12">
            <div className="decoration-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Fee Structure
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Transparent pricing for quality education. Payment plans available.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-card rounded-2xl overflow-hidden shadow-card">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                        Grade Level
                      </th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                        Annual Tuition
                      </th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                        Admission Fee
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {feeStructure.map((fee, index) => (
                      <tr 
                        key={fee.level} 
                        className={index !== feeStructure.length - 1 ? "border-b border-border" : ""}
                      >
                        <td className="px-6 py-4 text-foreground font-medium">
                          {fee.level}
                        </td>
                        <td className="px-6 py-4 text-center text-foreground">
                          {fee.annual}
                        </td>
                        <td className="px-6 py-4 text-center text-muted-foreground">
                          {fee.admission}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className="text-center text-muted-foreground text-sm mt-4">
              * Fees are subject to change. Scholarships and financial aid available for eligible students.
            </p>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="hero-gradient hero-pattern py-16 md:py-20">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
                Have Questions?
              </h2>
              <p className="text-primary-foreground/90 mb-8">
                Our admissions team is here to help you through every step of the process. 
                Reach out to us for personalized guidance.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-primary-foreground">
                  <Phone className="h-5 w-5 text-school-amber" />
                  <a href="tel:+1234567890" className="hover:text-school-amber transition-colors">
                    +1 (234) 567-8900
                  </a>
                </div>
                <div className="flex items-center gap-3 text-primary-foreground">
                  <Mail className="h-5 w-5 text-school-amber" />
                  <a href="mailto:admissions@brightfuture.edu" className="hover:text-school-amber transition-colors">
                    admissions@brightfuture.edu
                  </a>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 lg:justify-end">
              <Button variant="accent" size="lg" asChild>
                <Link to="/contact">
                  Schedule a Tour
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="lg" asChild>
                <Link to="/contact">Contact Admissions</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Admissions;
