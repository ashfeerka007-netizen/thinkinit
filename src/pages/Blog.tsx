import React, { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  Tag, 
  Clock, 
  User, 
  ArrowRight, 
  X, 
  Share2, 
  Sparkles, 
  CheckCircle2 
} from 'lucide-react';

export const Blog: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [readingArticle, setReadingArticle] = useState<any | null>(null);

  const posts = [
    {
      id: '1',
      title: 'How AI-Powered Hyperlocal Marketplaces Are Outperforming Aggregators',
      category: 'Digital Transformation',
      author: 'ThinkinIT Architecture Team',
      date: 'July 20, 2026',
      readTime: '6 min read',
      excerpt: 'Discover how neighborhood barber shops and dry cleaners are reclaiming their profit margins using white-label apps and localized AI dispatch engines.',
      content: `The traditional commission model of multi-city aggregator apps is squeezing small business margins by up to 30%. In 2026, hyperlocal software architecture allows independent merchant groups to pool resources and launch high-performance native apps under their own brand.\n\nKey Advantages:\n• Direct customer relationships without middleman interference\n• Automated push notification campaigns with 4x higher open rates\n• Lower payment processing overhead using integrated Stripe wallets\n\nThinkinIT Technologies provides turnkey multi-tenant infrastructure designed to launch hyperlocal portals in days.`
    },
    {
      id: '2',
      title: 'Building SOC2 Compliant Multi-Tenant SaaS on PostgreSQL & Node.js',
      category: 'Technology Articles',
      author: 'Lead DevOps Specialist',
      date: 'July 14, 2026',
      readTime: '8 min read',
      excerpt: 'A technical deep-dive into database schema isolation, JWT OAuth refresh cycles, and rate-limiting middleware for enterprise cloud reliability.',
      content: `Architecting multi-tenant databases requires strict isolation boundaries to guarantee customer data safety. In this article, we break down ThinkinIT's approach to row-level security (RLS), automated Docker containerization, and AWS multi-region failover protocols.`
    },
    {
      id: '3',
      title: 'The Future of AI Business Assistants: Beyond Basic Chatbots',
      category: 'AI Integration',
      author: 'Head of AI R&D',
      date: 'July 02, 2026',
      readTime: '5 min read',
      excerpt: 'How predictive demand forecasting and voice-assisted scheduling are replacing manual inventory counting for local retail and health clinics.',
      content: `Generative AI is shifting from passive chat to autonomous action. Learn how ThinkinAI monitors stock levels, generates purchase orders, and adjusts booking slots automatically.`
    },
    {
      id: '4',
      title: 'Why White Label Software Is the Secret Growth Hack for Franchises',
      category: 'Startup Journey',
      author: 'ThinkinIT Product Lead',
      date: 'June 25, 2026',
      readTime: '4 min read',
      excerpt: 'Why building software from scratch costs $200k+, while turnkey white-label platforms deliver enterprise features at a fraction of the time.',
      content: `Building custom mobile apps from zero often leads to delayed launches and technical debt. White-label SaaS frameworks provide pre-tested security, instant payment gateways, and proven UI components.`
    },
  ];

  const categories = ['All', 'Digital Transformation', 'Technology Articles', 'AI Integration', 'Startup Journey'];

  const filteredPosts = posts.filter((post) => {
    const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="pt-24 pb-20 bg-brand-dark min-h-screen">
      {/* Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <span className="px-3 py-1 rounded-full bg-brand-primary/20 text-brand-primary border border-brand-primary/30 text-xs font-bold uppercase tracking-wider">
          Tech Insights & Blog
        </span>
        <h1 className="font-heading font-extrabold text-4xl sm:text-6xl text-white mt-4 mb-4">
          Software Innovation & SaaS Engineering
        </h1>
        <p className="text-slate-300 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          Read articles on AI automation, hyperlocal marketplace engineering, cloud architecture, and digital transformation strategies.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search & Category Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12 bg-brand-card/60 p-4 rounded-2xl border border-brand-border">
          {/* Categories */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                  selectedCategory === cat
                    ? 'bg-brand-primary text-white shadow-glow-primary'
                    : 'text-slate-400 hover:text-white bg-brand-dark/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Search tech articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-brand-dark border border-brand-border rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-primary"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          </div>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="glass-panel glass-panel-hover p-8 rounded-3xl border border-brand-border flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-2.5 py-1 rounded-md bg-brand-primary/20 text-brand-primary text-[10px] font-bold">
                    {post.category}
                  </span>
                  <span className="text-[11px] text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-brand-accent" /> {post.readTime}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-xl text-white mb-3 hover:text-brand-primary transition-colors cursor-pointer" onClick={() => setReadingArticle(post)}>
                  {post.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-6">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-brand-border/60 flex items-center justify-between">
                <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-brand-primary" />
                  <span>{post.author}</span>
                </div>

                <button
                  onClick={() => setReadingArticle(post)}
                  className="text-xs font-bold text-brand-primary hover:text-white flex items-center gap-1"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Slide-over Reader Modal */}
      {readingArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark/85 backdrop-blur-md">
          <div className="relative w-full max-w-2xl max-h-[85vh] bg-brand-card border border-brand-border rounded-3xl p-8 shadow-2xl overflow-y-auto">
            <button
              onClick={() => setReadingArticle(null)}
              className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white bg-brand-dark/80 rounded-xl"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-4">
              <span className="px-3 py-1 rounded bg-brand-primary/20 text-brand-primary text-xs font-bold font-mono">
                {readingArticle.category}
              </span>
              <h2 className="font-heading font-bold text-2xl text-white">{readingArticle.title}</h2>
              <div className="flex items-center gap-4 text-xs text-slate-400 pb-4 border-b border-brand-border">
                <span>By {readingArticle.author}</span> • <span>{readingArticle.date}</span> • <span>{readingArticle.readTime}</span>
              </div>

              <div className="text-slate-200 text-sm leading-relaxed whitespace-pre-line pt-2">
                {readingArticle.content}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
