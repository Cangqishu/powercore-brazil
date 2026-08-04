import { useState } from 'react';
import { Clock, ArrowRight, Search, Tag } from 'lucide-react';
import { useParams, Link } from 'react-router-dom';
import { blogPosts, getBlogPostBySlug, categories } from '../data/blog';
import { Helmet } from 'react-helmet-async';

export default function Blog() {
  const { slug } = useParams<{ slug: string }>();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const selectedPost = slug ? getBlogPostBySlug(slug) : null;

  if (selectedPost) {
    const articleJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: selectedPost.title,
      description: selectedPost.excerpt,
      image: selectedPost.imageUrl,
      author: {
        '@type': 'Organization',
        name: selectedPost.author,
      },
      publisher: {
        '@type': 'Organization',
        name: 'PowerCore',
        logo: {
          '@type': 'ImageObject',
          url: 'https://dulizhan-kappa.vercel.app/favicon.svg',
        },
      },
      datePublished: selectedPost.publishedAt,
      dateModified: selectedPost.publishedAt,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `https://dulizhan-kappa.vercel.app/blog/${selectedPost.slug}`,
      },
    };

    return (
      <div className="min-h-screen bg-tech-dark pt-16">
        <Helmet>
          <title>{selectedPost.title} | PowerCore Blog</title>
          <meta name="description" content={selectedPost.excerpt} />
          <meta name="keywords" content={`${selectedPost.category}, energy storage, battery, BMS, PowerCore`} />
          <meta property="og:title" content={selectedPost.title} />
          <meta property="og:description" content={selectedPost.excerpt} />
          <meta property="og:type" content="article" />
          <meta property="og:image" content={selectedPost.imageUrl} />
          <meta property="og:url" content={`https://dulizhan-kappa.vercel.app/blog/${selectedPost.slug}`} />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={selectedPost.title} />
          <meta name="twitter:description" content={selectedPost.excerpt} />
          <meta name="twitter:image" content={selectedPost.imageUrl} />
          <link rel="canonical" href={`https://dulizhan-kappa.vercel.app/blog/${selectedPost.slug}`} />
          <script type="application/ld+json">{JSON.stringify(articleJsonLd)}</script>
        </Helmet>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-4 mb-6">
            <span className="px-3 py-1 bg-tech-blue/10 text-tech-blue text-xs font-medium rounded-full">
              {selectedPost.category}
            </span>
            <span className="text-gray-500 text-sm flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {selectedPost.readTime} min read
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-6">
            {selectedPost.title}
          </h1>

          <div className="aspect-video rounded-2xl overflow-hidden bg-white/5 mb-8">
            <img
              src={selectedPost.imageUrl}
              alt={selectedPost.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="prose prose-invert max-w-none">
            {selectedPost.content.split('\n\n').map((paragraph, index) => {
              if (paragraph.startsWith('## ')) {
                return <h2 key={index} className="font-display text-2xl font-bold text-white mt-8 mb-4">{paragraph.replace('## ', '')}</h2>;
              }
              if (paragraph.startsWith('### ')) {
                return <h3 key={index} className="font-display text-xl font-semibold text-white mt-6 mb-3">{paragraph.replace('### ', '')}</h3>;
              }
              if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                return <strong key={index} className="text-tech-blue">{paragraph.replace(/\*\*/g, '')}</strong>;
              }
              if (paragraph.includes('**')) {
                const parts = paragraph.split(/(\*\*.*?\*\*)/g);
                return (
                  <p key={index} className="text-gray-300 mb-4 leading-relaxed">
                    {parts.map((part, i) => 
                      part.startsWith('**') && part.endsWith('**')
                        ? <strong key={i} className="text-white">{part.replace(/\*\*/g, '')}</strong>
                        : part
                    )}
                  </p>
                );
              }
              if (paragraph.includes('- ')) {
                const items = paragraph.split('\n').filter(item => item.trim());
                return (
                  <ul key={index} className="list-disc list-inside space-y-2 mb-4 text-gray-300">
                    {items.map((item, i) => <li key={i}>{item.replace('- ', '')}</li>)}
                  </ul>
                );
              }
              return <p key={index} className="text-gray-300 mb-4 leading-relaxed">{paragraph}</p>;
            })}
          </div>

          <div className="mt-12 border-t border-white/10 pt-8">
            <h3 className="font-semibold text-white mb-6">Related Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {blogPosts
                .filter(post => post.category === selectedPost.category && post.id !== selectedPost.id)
                .slice(0, 2)
                .map(post => (
                  <article key={post.id}>
                    <Link to={`/blog/${post.slug}`} className="flex gap-4 group">
                      <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={post.imageUrl}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div>
                        <span className="text-tech-blue text-xs font-medium">{post.category}</span>
                        <h4 className="font-semibold text-white mt-1 mb-2 group-hover:text-tech-blue transition-colors">{post.title}</h4>
                        <p className="text-gray-400 text-sm line-clamp-2">{post.excerpt}</p>
                      </div>
                    </Link>
                  </article>
                ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-tech-dark pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
            Technology Blog
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Stay updated with the latest trends in energy storage technology, battery management systems, and renewable energy solutions.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-6 mb-12">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:border-tech-blue focus:outline-none transition-colors"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Tag className="w-5 h-5 text-gray-400" />
            {['All', ...categories].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-tech-blue text-tech-dark'
                    : 'bg-white/5 text-gray-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article key={post.id}>
              <Link to={`/blog/${post.slug}`} className="card-hover group block">
                <div className="aspect-video rounded-lg overflow-hidden mb-6 bg-white/5">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex items-center gap-4 mb-3">
                  <span className="px-3 py-1 bg-tech-blue/10 text-tech-blue text-xs font-medium rounded-full">
                    {post.category}
                  </span>
                  <span className="text-gray-500 text-sm flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {post.readTime} min
                  </span>
                </div>
                <h3 className="font-semibold text-white text-lg mb-2 group-hover:text-tech-blue transition-colors">{post.title}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                <span className="flex items-center gap-2 text-tech-blue hover:text-tech-green transition-colors">
                  Read More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </article>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No articles found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
