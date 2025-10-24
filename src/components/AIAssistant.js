'use client';

import { useState } from 'react';

export default function AIAssistant({ currentSection, formData, onSuggestion }) {
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const generateSuggestions = async (type) => {
    setIsLoading(true);
    setShowSuggestions(true);
    
    // Simulate AI processing
    setTimeout(() => {
      let newSuggestions = [];
      
      switch (type) {
        case 'summary':
          newSuggestions = [
            "Results-driven professional with 5+ years of experience in software development, specializing in full-stack web applications and cloud technologies.",
            "Dynamic marketing specialist with proven track record of increasing brand awareness by 40% and driving customer engagement through innovative digital campaigns.",
            "Experienced project manager with expertise in agile methodologies, leading cross-functional teams to deliver projects 20% ahead of schedule."
          ];
          break;
        case 'skills':
          newSuggestions = [
            ["JavaScript", "React", "Node.js", "Python", "AWS", "Docker", "MongoDB", "Git"],
            ["Digital Marketing", "SEO/SEM", "Google Analytics", "Social Media Strategy", "Content Marketing", "Email Campaigns"],
            ["Project Management", "Agile/Scrum", "Stakeholder Management", "Risk Assessment", "Budget Planning", "Team Leadership"]
          ];
          break;
        case 'bullets':
          newSuggestions = [
            "Developed and maintained web applications serving 10,000+ daily users, resulting in 25% increase in user engagement",
            "Implemented automated testing processes that reduced bug reports by 40% and improved deployment efficiency",
            "Collaborated with cross-functional teams to deliver 15+ projects on time and within budget constraints",
            "Optimized database queries and application performance, achieving 30% faster load times",
            "Mentored 3 junior developers, improving team productivity and code quality standards"
          ];
          break;
        default:
          newSuggestions = ["No suggestions available for this section."];
      }
      
      setSuggestions(newSuggestions);
      setIsLoading(false);
    }, 2000);
  };

  const applySuggestion = (suggestion) => {
    onSuggestion(suggestion);
    setShowSuggestions(false);
  };

  const getSectionTips = () => {
    switch (currentSection) {
      case 'personal':
        return {
          title: "Personal Information Tips",
          tips: [
            "Use a professional email address",
            "Include a phone number with area code",
            "Add your LinkedIn profile URL",
            "Keep your summary concise (2-3 sentences)"
          ]
        };
      case 'experience':
        return {
          title: "Experience Section Tips",
          tips: [
            "Start bullet points with action verbs",
            "Include quantifiable achievements",
            "Focus on recent and relevant experience",
            "Use present tense for current role"
          ]
        };
      case 'education':
        return {
          title: "Education Tips",
          tips: [
            "List degree type and major",
            "Include graduation year",
            "Add GPA if 3.5 or higher",
            "Mention relevant coursework or honors"
          ]
        };
      case 'skills':
        return {
          title: "Skills Section Tips",
          tips: [
            "Include both hard and soft skills",
            "Match skills to job requirements",
            "Group similar skills together",
            "Be honest about your proficiency level"
          ]
        };
      default:
        return null;
    }
  };

  const sectionTips = getSectionTips();

  return (
    <div className="bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-6 space-y-4">
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-800">AI Assistant</h3>
      </div>

      {/* AI Suggestions */}
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {currentSection === 'personal' && (
            <button
              onClick={() => generateSuggestions('summary')}
              disabled={isLoading}
              className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-300 disabled:opacity-50 text-sm"
            >
              {isLoading ? '🤖 Generating...' : '✨ Generate Summary'}
            </button>
          )}
          
          {currentSection === 'skills' && (
            <button
              onClick={() => generateSuggestions('skills')}
              disabled={isLoading}
              className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-300 disabled:opacity-50 text-sm"
            >
              {isLoading ? '🤖 Generating...' : '🎯 Suggest Skills'}
            </button>
          )}
          
          {currentSection === 'experience' && (
            <button
              onClick={() => generateSuggestions('bullets')}
              disabled={isLoading}
              className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-300 disabled:opacity-50 text-sm"
            >
              {isLoading ? '🤖 Generating...' : '📝 Improve Bullets'}
            </button>
          )}
        </div>

        {/* Display suggestions */}
        {showSuggestions && (
          <div className="space-y-3">
            <h4 className="font-medium text-gray-800">AI Suggestions:</h4>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {suggestions.map((suggestion, index) => (
                <div key={index} className="bg-white border border-gray-200 rounded-lg p-3">
                  {Array.isArray(suggestion) ? (
                    <div className="flex flex-wrap gap-1">
                      {suggestion.map((skill, skillIndex) => (
                        <span key={skillIndex} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-700 text-sm">{suggestion}</p>
                  )}
                  <button
                    onClick={() => applySuggestion(suggestion)}
                    className="mt-2 text-blue-600 hover:text-blue-800 text-xs font-medium"
                  >
                    Use This Suggestion →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Section Tips */}
      {sectionTips && (
        <div className="border-t border-purple-200 pt-4">
          <h4 className="font-medium text-gray-800 mb-2">{sectionTips.title}</h4>
          <ul className="space-y-1">
            {sectionTips.tips.map((tip, index) => (
              <li key={index} className="text-sm text-gray-600 flex items-start space-x-2">
                <span className="text-purple-500 mt-1">•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Resume Score */}
      <div className="border-t border-purple-200 pt-4">
        <div className="flex items-center justify-between mb-2">
          <span className="font-medium text-gray-800">Resume Score</span>
          <span className="text-lg font-bold text-green-600">85/100</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full" style={{width: '85%'}}></div>
        </div>
        <p className="text-xs text-gray-600 mt-1">Add more skills to improve your score</p>
      </div>
    </div>
  );
}