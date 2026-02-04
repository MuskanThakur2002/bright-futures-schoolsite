interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumb?: string;
}

const PageHeader = ({ title, subtitle, breadcrumb }: PageHeaderProps) => {
  return (
    <section className="page-header-bg hero-pattern relative overflow-hidden">
      <div className="container-wide py-16 md:py-24 text-center relative z-10">
        {breadcrumb && (
          <p className="text-primary-foreground/70 text-sm font-medium mb-3 animate-fade-in">
            Home / {breadcrumb}
          </p>
        )}
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary-foreground mb-4 animate-slide-up">
          {title}
        </h1>
        {subtitle && (
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto animate-slide-up delay-100">
            {subtitle}
          </p>
        )}
      </div>
      {/* Decorative wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            d="M0 60V30C240 10 480 0 720 10C960 20 1200 40 1440 30V60H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default PageHeader;
