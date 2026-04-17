import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, ArrowLeft, Share2 } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/data/mockData";

const BlogArticle = () => {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) return <Navigate to="/blog" />;

  const relatedPosts = blogPosts.filter((p) => p.id !== post.id).slice(0, 2);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20 lg:pt-24">
        <article className="container mx-auto px-4 lg:px-8 py-8 max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
              <Link to="/" className="hover:text-foreground">Home</Link>
              <span>/</span>
              <Link to="/blog" className="hover:text-foreground">Blog</Link>
              <span>/</span>
              <span className="text-foreground truncate">{post.title}</span>
            </nav>

            <div className="flex items-center gap-2 mb-4">
              <Badge variant="secondary">{post.category}</Badge>
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" /> {post.readTime}
              </span>
            </div>

            <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">{post.title}</h1>

            <div className="flex items-center justify-between mb-6">
              <div className="text-sm text-muted-foreground">
                By <span className="text-foreground font-medium">{post.author}</span> • {post.date}
              </div>
              <Button variant="ghost" size="sm" onClick={() => navigator.clipboard.writeText(window.location.href)}>
                <Share2 className="h-4 w-4 mr-1" /> Share
              </Button>
            </div>

            <div className="aspect-[16/9] rounded-lg overflow-hidden mb-8">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
            </div>

            <div className="prose prose-lg max-w-none text-foreground">
              {post.content.split("\n\n").map((block, i) => {
                if (block.startsWith("## ")) {
                  return <h2 key={i} className="text-xl font-bold text-foreground mt-8 mb-4">{block.replace("## ", "")}</h2>;
                }
                if (block.startsWith("- ")) {
                  return (
                    <ul key={i} className="list-disc pl-6 space-y-1 text-muted-foreground mb-4">
                      {block.split("\n").map((item, j) => (
                        <li key={j}>{item.replace(/^- (\[.\] )?/, "")}</li>
                      ))}
                    </ul>
                  );
                }
                if (block.match(/^\d\./)) {
                  return (
                    <ol key={i} className="list-decimal pl-6 space-y-1 text-muted-foreground mb-4">
                      {block.split("\n").map((item, j) => (
                        <li key={j}>{item.replace(/^\d+\.\s*/, "")}</li>
                      ))}
                    </ol>
                  );
                }
                return <p key={i} className="text-muted-foreground mb-4 leading-relaxed">{block}</p>;
              })}
            </div>

            {/* Related Posts */}
            {relatedPosts.length > 0 && (
              <div className="mt-12 pt-8 border-t border-border">
                <h3 className="text-xl font-semibold text-foreground mb-6">Related Articles</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {relatedPosts.map((rp) => (
                    <Link key={rp.id} to={`/blog/${rp.slug}`} className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                      <div className="aspect-[16/10] overflow-hidden">
                        <img src={rp.image} alt={rp.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-4">
                        <h4 className="font-semibold text-foreground line-clamp-2">{rp.title}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{rp.readTime}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8">
              <Button variant="outline" asChild>
                <Link to="/blog"><ArrowLeft className="h-4 w-4 mr-2" /> Back to Blog</Link>
              </Button>
            </div>
          </motion.div>
        </article>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default BlogArticle;
