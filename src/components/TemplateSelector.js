'use client';

export default function TemplateSelector({ selectedTemplate, onTemplateChange }) {
  const templates = [
    {
      id: 'modern',
      name: 'Modern',
      description: 'Clean design with color accents, perfect for tech and creative roles',
      preview: '/api/placeholder/200/250',
      features: ['Colorful header', 'Clean layout', 'ATS-friendly']
    },
    {
      id: 'classic',
      name: 'Classic',
      description: 'Traditional professional layout, ideal for corporate positions',
      preview: '/api/placeholder/200/250',
      features: ['Traditional format', 'Conservative design', 'Widely accepted']
    },
    {
      id: 'creative',
      name: 'Creative',
      description: 'Unique design elements for designers and creative professionals',
      preview: '/api/placeholder/200/250',
      features: ['Artistic layout', 'Visual appeal', 'Stand out design']
    },
    {
      id: 'minimal',
      name: 'Minimal',
      description: 'Simple and clean, focuses on content over design',
      preview: '/api/placeholder/200/250',
      features: ['Ultra clean', 'Content focused', 'Easy to read']
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Choose Your Template</h2>
        <p className="text-gray-600">Select a template that best fits your industry and personal style</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {templates.map((template) => (
          <div
            key={template.id}
            className={`relative border-2 rounded-lg p-4 cursor-pointer transition-all duration-300 hover:shadow-lg ${
              selectedTemplate === template.id
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => onTemplateChange(template.id)}
          >
            {/* Preview placeholder */}
            <div className="w-full h-40 bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-300 rounded-lg mx-auto mb-2"></div>
                <div className="space-y-1">
                  <div className="h-2 bg-gray-300 rounded w-full"></div>
                  <div className="h-2 bg-gray-300 rounded w-3/4"></div>
                  <div className="h-2 bg-gray-300 rounded w-1/2"></div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold text-gray-800">{template.name}</h3>
              <p className="text-sm text-gray-600">{template.description}</p>
              
              <div className="flex flex-wrap gap-1">
                {template.features.map((feature, index) => (
                  <span
                    key={index}
                    className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>

            {selectedTemplate === template.id && (
              <div className="absolute top-2 right-2">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h4 className="font-medium text-blue-800 mb-1">Template Tip</h4>
            <p className="text-sm text-blue-700">
              All our templates are ATS-friendly and can be customized with your content. 
              You can always change your template later without losing your information.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}