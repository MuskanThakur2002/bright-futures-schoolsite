import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { ArrowRight, X } from "lucide-react";

// Gallery categories and images
const categories = ["All", "Campus", "Events", "Sports", "Arts", "Academics"];

const galleryImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=400&fit=crop",
    alt: "Modern school building exterior",
    category: "Campus",
    title: "Main Academic Building",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&h=400&fit=crop",
    alt: "Students in classroom",
    category: "Academics",
    title: "Interactive Learning Session",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&h=400&fit=crop",
    alt: "School library",
    category: "Campus",
    title: "Library & Resource Center",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=400&fit=crop",
    alt: "Basketball game",
    category: "Sports",
    title: "Annual Sports Meet",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600&h=400&fit=crop",
    alt: "Music performance",
    category: "Arts",
    title: "Annual Music Concert",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop",
    alt: "Graduation ceremony",
    category: "Events",
    title: "Graduation Day 2025",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1522661067900-ab829854a57f?w=600&h=400&fit=crop",
    alt: "Science lab",
    category: "Academics",
    title: "Chemistry Lab Experiments",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=600&h=400&fit=crop",
    alt: "Swimming pool",
    category: "Sports",
    title: "Swimming Competition",
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1460518451285-97b6aa326961?w=600&h=400&fit=crop",
    alt: "Art class",
    category: "Arts",
    title: "Creative Arts Workshop",
  },
  {
    id: 10,
    src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=400&fit=crop",
    alt: "School event",
    category: "Events",
    title: "Cultural Festival",
  },
  {
    id: 11,
    src: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&h=400&fit=crop",
    alt: "School garden",
    category: "Campus",
    title: "Campus Green Spaces",
  },
  {
    id: 12,
    src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=400&fit=crop",
    alt: "Computer lab",
    category: "Academics",
    title: "Technology Lab",
  },
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);

  const filteredImages = activeCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <Layout>
      <PageHeader
        title="Photo Gallery"
        subtitle="Explore moments from campus life, events, and activities at Bright Future Academy."
        breadcrumb="Gallery"
      />

      {/* Gallery Section */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer card-hover"
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span className="text-xs font-medium text-school-amber mb-1 block">
                      {image.category}
                    </span>
                    <h3 className="text-primary-foreground font-medium">
                      {image.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-primary/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-primary-foreground hover:text-school-amber transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="h-8 w-8" />
          </button>
          <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedImage.src.replace("w=600&h=400", "w=1200&h=800")}
              alt={selectedImage.alt}
              className="w-full h-auto rounded-2xl shadow-2xl"
            />
            <div className="text-center mt-4">
              <span className="text-school-amber text-sm font-medium">
                {selectedImage.category}
              </span>
              <h3 className="text-primary-foreground text-xl font-heading font-semibold mt-1">
                {selectedImage.title}
              </h3>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="hero-gradient hero-pattern py-16 md:py-20">
        <div className="container-wide text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Want to Be Part of These Memories?
          </h2>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-8">
            Join our vibrant community and create lasting memories with fellow students.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="accent" size="lg" asChild>
              <Link to="/admissions">
                Apply Now
                <ArrowRight className="h-4 w-4" />
              </Link>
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

export default Gallery;
