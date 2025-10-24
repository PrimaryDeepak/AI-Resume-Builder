'use client';

import { useState } from 'react';

export default function TemplateGallery({ onTemplateSelect }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', name: 'All Templates', count: 24 },
    { id: 'modern', name: 'Modern', count: 8 },
    { id: 'classic', name: 'Classic', count: 6 },
    { id: 'creative', name: 'Creative', count: 5 },
    { id: 'minimal', name: 'Minimal', count: 5 }
  ];

  const templates = [
    {
      id: 1,
      name: 'Modern Professional',
      category: 'modern',
      description: 'Clean design with color accents, perfect for tech roles',
      preview: '/api/placeholder/300/400',
      features: ['ATS-Friendly', 'Color Accents', 'Modern Layout'],
      rating: 4.9,
      downloads: 15240,
      isPremium: false
    },
    {
      id: 2,
      name: 'Executive Classic',
      category: 'classic',
      description: 'Traditional professional layout for corporate positions',
      preview: '/api/placeholder/300/400',
      features: ['Conservative Design', 'Executive Level', 'Widely Accepted'],
      rating: 4.8,
      downloads: 12890,
      isPremium: false
    },
    {
      id: 3,
      name: 'Creative Designer',
      category: 'creative',
      description: 'Unique design elements for creative professionals',
      preview: '/api/placeholder/300/400',
      features: ['Visual Appeal', 'Creative Layout', 'Portfolio Ready'],
      rating: 4.7,
      downloads: 8650,
      isPremium: true
    },
    {
      id: 4,
      name: 'Minimal Clean',
      category: 'minimal',
      description: 'Simple and clean, focuses on content over design',
      preview: '/api/placeholder/300/400',
      features: ['Ultra Clean', 'Content Focused', 'Easy to Read'],
      rating: 4.6,
      downloads: 9420,
      isPremium: false
    },
    {
      id: 5,
      name: 'Tech Startup',
      category: 'modern',
      description: 'Perfect for startup and tech company applications',
      preview: '/api/placeholder/300/400',
      features: ['Tech Focused', 'Startup Ready', 'Skills Highlight'],
      rating: 4.8,
      downloads: 11200,
      isPremium: true
    },
    {
      id: 6,
      name: 'Academic Scholar',
      category: 'classic',
      description: 'Ideal for academic and research positions',
      preview: '/api/placeholder/300/400',
      features: ['Academic Style', 'Research Focused', 'Publication Ready'],
      rating: 4.5,
      downloads: 5830,
      isPremium: false
    },
    {
      id: 7,
      name: 'Creative Agency',
      category: 'creative',
      description: 'Bold design for marketing and creative agencies',
      preview: '/api/placeholder/300/400',
      features: ['Bold Design', 'Agency Style', 'Creative Elements'],
      rating: 4.9,
      downloads: 7650,
      isPremium: true
    },
    {
      id: 8,
      name: 'Simple Elegance',
      category: 'minimal',
      description: 'Elegant simplicity for any professional field',
      preview: '/api/placeholder/300/400',
      features: ['Elegant Design', 'Universal Appeal', 'Professional'],
      rating: 4.7,
      downloads: 10100,
      isPremium: false
    }
  ];

  const filteredTemplates = templates.filter(template => {
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Choose Your Template</h2>
          <p className="text-gray-600">Select from our collection of professionally designed resume templates</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search templates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            <option>Most Popular</option>
            <option>Newest</option>
            <option>Highest Rated</option>
            <option>Most Downloaded</option>
          </select>
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-4 py-2 rounded-full font-medium transition-colors ${
              selectedCategory === category.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category.name} ({category.count})
          </button>
        ))}
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredTemplates.map((template) => (
          <div key={template.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
            {/* Template Preview */}
            <div className="relative aspect-[3/4] bg-gray-100">
              {/* Placeholder for template preview */}
              <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-16 h-16 bg-white rounded-lg shadow-sm mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 bg-white rounded w-full"></div>
                    <div className="h-2 bg-white rounded w-3/4"></div>
                    <div className="h-2 bg-white rounded w-1/2"></div>
                  </div>
                </div>
              </div>
              
              {template.isPremium && (
                <div className="absolute top-3 right-3">
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                    PRO
                  </span>
                </div>
              )}
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
                <button
                  onClick={() => onTemplateSelect && onTemplateSelect(template)}
                  className="bg-white text-gray-800 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors"
                >
                  Use Template
                </button>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                  Preview
                </button>
              </div>
            </div>

            {/* Template Info */}
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-800 text-lg">{template.name}</h3>
                <div className="flex items-center space-x-1">
                  <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-sm text-gray-600">{template.rating}</span>
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-3">{template.description}</p>

              <div className="flex flex-wrap gap-1 mb-3">
                {template.features.map((feature, index) => (
                  <span key={index} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
                    {feature}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>{template.downloads.toLocaleString()} downloads</span>
                <button className="text-blue-600 hover:text-blue-800 font-medium">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center">
        <button className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors font-medium">
          Load More Templates
        </button>
      </div>
    </div>
  );
}