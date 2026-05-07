'use client'

import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: 'How AI is Transforming Recruitment',
      excerpt:
        'Discover how artificial intelligence is revolutionizing the way companies hire and find top talent.',
      date: 'March 15, 2024',
      author: 'Sarah Johnson',
      category: 'AI & Technology',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
    },
    {
      id: 2,
      title: '5 Strategies to Reduce Time-to-Hire',
      excerpt:
        'Learn proven strategies to streamline your recruitment process and hire faster without compromising quality.',
      date: 'March 10, 2024',
      author: 'Michael Chen',
      category: 'HR Tips',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
    },
    {
      id: 3,
      title: 'Reducing Bias in Recruitment with AI',
      excerpt:
        'Explore how AI can help eliminate unconscious bias and create more equitable hiring processes.',
      date: 'March 5, 2024',
      author: 'Emma Rodriguez',
      category: 'Diversity & Inclusion',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
    },
    {
      id: 4,
      title: 'The Future of Work: Remote Hiring',
      excerpt:
        'As remote work becomes the norm, discover how to build effective remote teams with the right tools.',
      date: 'February 28, 2024',
      author: 'David Kim',
      category: 'Remote Work',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
    },
    {
      id: 5,
      title: 'Candidate Experience Matters: A Case Study',
      excerpt:
        'Learn how companies improved their hiring process and candidate satisfaction with RecruiterAI.',
      date: 'February 20, 2024',
      author: 'Lisa Wang',
      category: 'Case Studies',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
    },
    {
      id: 6,
      title: 'Building a Strong Employer Brand',
      excerpt:
        'Discover how to attract top talent by building a compelling employer brand that resonates with candidates.',
      date: 'February 15, 2024',
      author: 'James Wilson',
      category: 'Employer Branding',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
    },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />

      <main className="flex-1">
        {/* Hero */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              RecruiterAI Blog
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Insights, tips, and trends on AI-powered recruitment, hiring best practices, and the
              future of work.
            </p>
          </div>
        </section>

        {/* Blog Posts */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-colors group"
                >
                  <div className="h-48 bg-gradient-to-br from-primary/10 to-accent/10 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-primary uppercase">
                        {post.category}
                      </span>
                      <span className="text-xs text-muted-foreground">{post.date}</span>
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-3 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <span className="text-xs text-muted-foreground">By {post.author}</span>
                      <Button variant="outline" size="sm">
                        Read More
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-20 px-4 bg-gradient-to-r from-primary/10 to-accent/10 border-y border-primary/30">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Subscribe to Our Newsletter
            </h2>
            <p className="text-muted-foreground mb-8">
              Get the latest insights on AI-powered recruitment delivered to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-input border border-border rounded-md px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button className="bg-primary hover:bg-primary/90">Subscribe</Button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
