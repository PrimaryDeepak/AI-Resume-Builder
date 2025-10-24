'use client';

import { useState } from 'react';

export default function ResumePreview({ resumeData, template = "modern" }) {
    const [scale, setScale] = useState(0.7);

    const renderModernTemplate = () => (
        <div className="bg-white w-[8.5in] min-h-[11in] mx-auto shadow-lg" style={{ transform: `scale(${scale})`, transformOrigin: 'top center' }}>
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8">
                <h1 className="text-3xl font-bold mb-2">{resumeData.personalInfo?.fullName || 'Your Name'}</h1>
                <p className="text-lg opacity-90">{resumeData.personalInfo?.title || 'Professional Title'}</p>
                <div className="flex flex-wrap gap-4 mt-4 text-sm">
                    {resumeData.personalInfo?.email && (
                        <span>📧 {resumeData.personalInfo.email}</span>
                    )}
                    {resumeData.personalInfo?.phone && (
                        <span>📱 {resumeData.personalInfo.phone}</span>
                    )}
                    {resumeData.personalInfo?.location && (
                        <span>📍 {resumeData.personalInfo.location}</span>
                    )}
                    {resumeData.personalInfo?.linkedin && (
                        <span>💼 {resumeData.personalInfo.linkedin}</span>
                    )}
                </div>
            </div>

            <div className="p-8 space-y-6">
                {/* Summary */}
                {resumeData.personalInfo?.summary && (
                    <section>
                        <h2 className="text-xl font-bold text-gray-800 border-b-2 border-blue-600 pb-2 mb-4">Professional Summary</h2>
                        <p className="text-gray-700 leading-relaxed">{resumeData.personalInfo.summary}</p>
                    </section>
                )}

                {/* Experience */}
                {resumeData.experience && resumeData.experience.length > 0 && (
                    <section>
                        <h2 className="text-xl font-bold text-gray-800 border-b-2 border-blue-600 pb-2 mb-4">Professional Experience</h2>
                        <div className="space-y-4">
                            {resumeData.experience.map((job, index) => (
                                <div key={index}>
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <h3 className="text-lg font-semibold text-gray-800">{job.position}</h3>
                                            <p className="text-blue-600 font-medium">{job.company}</p>
                                        </div>
                                        <span className="text-sm text-gray-600">{job.startDate} - {job.endDate || 'Present'}</span>
                                    </div>
                                    {job.location && <p className="text-sm text-gray-600 mb-2">{job.location}</p>}
                                    {job.description && (
                                        <ul className="list-disc list-inside text-gray-700 space-y-1">
                                            {job.description.split('\n').map((bullet, i) => (
                                                <li key={i}>{bullet}</li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Education */}
                {resumeData.education && resumeData.education.length > 0 && (
                    <section>
                        <h2 className="text-xl font-bold text-gray-800 border-b-2 border-blue-600 pb-2 mb-4">Education</h2>
                        <div className="space-y-3">
                            {resumeData.education.map((edu, index) => (
                                <div key={index}>
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="text-lg font-semibold text-gray-800">{edu.degree}</h3>
                                            <p className="text-blue-600 font-medium">{edu.school}</p>
                                            {edu.gpa && <p className="text-sm text-gray-600">GPA: {edu.gpa}</p>}
                                        </div>
                                        <span className="text-sm text-gray-600">{edu.graduationDate}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Skills */}
                {resumeData.skills && resumeData.skills.length > 0 && (
                    <section>
                        <h2 className="text-xl font-bold text-gray-800 border-b-2 border-blue-600 pb-2 mb-4">Skills</h2>
                        <div className="flex flex-wrap gap-2">
                            {resumeData.skills.map((skill, index) => (
                                <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );

    const renderCreativeTemplate = () => (
        <div className="bg-white w-[8.5in] min-h-[11in] mx-auto shadow-lg relative overflow-hidden" style={{ transform: `scale(${scale})`, transformOrigin: 'top center' }}>
            {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-pink-300 to-purple-300 opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-blue-300 to-green-300 opacity-20"></div>

            <div className="relative z-10 p-8 space-y-6">
                {/* Header */}
                <div className="text-center">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                        {resumeData.personalInfo?.fullName || 'Your Name'}
                    </h1>
                    <p className="text-xl text-gray-700 mb-4">{resumeData.personalInfo?.title || 'Creative Professional'}</p>
                    <div className="flex justify-center flex-wrap gap-3 text-sm">
                        {resumeData.personalInfo?.email && (
                            <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full">📧 {resumeData.personalInfo.email}</span>
                        )}
                        {resumeData.personalInfo?.phone && (
                            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">📱 {resumeData.personalInfo.phone}</span>
                        )}
                        {resumeData.personalInfo?.location && (
                            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full">📍 {resumeData.personalInfo.location}</span>
                        )}
                    </div>
                </div>

                {/* Summary */}
                {resumeData.personalInfo?.summary && (
                    <section className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl">
                        <h2 className="text-lg font-bold text-purple-800 mb-3 flex items-center">
                            <span className="w-3 h-3 bg-purple-500 rounded-full mr-2"></span>
                            About Me
                        </h2>
                        <p className="text-gray-700 leading-relaxed italic">{resumeData.personalInfo.summary}</p>
                    </section>
                )}

                {/* Experience */}
                {resumeData.experience && resumeData.experience.length > 0 && (
                    <section>
                        <h2 className="text-lg font-bold text-purple-800 mb-4 flex items-center">
                            <span className="w-3 h-3 bg-purple-500 rounded-full mr-2"></span>
                            Experience Journey
                        </h2>
                        <div className="space-y-4">
                            {resumeData.experience.map((job, index) => (
                                <div key={index} className="border-l-4 border-purple-300 pl-6 pb-4">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <h3 className="text-lg font-semibold text-gray-800">{job.position}</h3>
                                            <p className="text-purple-600 font-medium">{job.company}</p>
                                        </div>
                                        <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-sm">{job.startDate} - {job.endDate || 'Present'}</span>
                                    </div>
                                    {job.description && (
                                        <div className="text-gray-700 text-sm">
                                            {job.description.split('\n').map((bullet, i) => (
                                                <p key={i} className="mb-1">• {bullet}</p>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Skills & Education side by side */}
                <div className="grid md:grid-cols-2 gap-6">
                    {/* Skills */}
                    {resumeData.skills && resumeData.skills.length > 0 && (
                        <section>
                            <h2 className="text-lg font-bold text-purple-800 mb-3 flex items-center">
                                <span className="w-3 h-3 bg-purple-500 rounded-full mr-2"></span>
                                Skills
                            </h2>
                            <div className="space-y-2">
                                {resumeData.skills.map((skill, index) => (
                                    <div key={index} className="flex items-center">
                                        <span className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mr-2"></span>
                                        <span className="text-gray-700 text-sm">{skill}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Education */}
                    {resumeData.education && resumeData.education.length > 0 && (
                        <section>
                            <h2 className="text-lg font-bold text-purple-800 mb-3 flex items-center">
                                <span className="w-3 h-3 bg-purple-500 rounded-full mr-2"></span>
                                Education
                            </h2>
                            <div className="space-y-3">
                                {resumeData.education.map((edu, index) => (
                                    <div key={index}>
                                        <h3 className="font-semibold text-gray-800 text-sm">{edu.degree}</h3>
                                        <p className="text-purple-600 text-sm">{edu.school}</p>
                                        <p className="text-gray-600 text-xs">{edu.graduationDate}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
    );

    const renderMinimalTemplate = () => (
        <div className="bg-white w-[8.5in] min-h-[11in] mx-auto shadow-lg" style={{ transform: `scale(${scale})`, transformOrigin: 'top center' }}>
            <div className="p-12 space-y-8">
                {/* Header */}
                <div className="border-b border-gray-200 pb-8">
                    <h1 className="text-5xl font-light text-gray-800 mb-2">{resumeData.personalInfo?.fullName || 'Your Name'}</h1>
                    <p className="text-lg text-gray-600 mb-6">{resumeData.personalInfo?.title || 'Professional Title'}</p>
                    <div className="flex flex-wrap gap-6 text-sm text-gray-600">
                        {resumeData.personalInfo?.email && <span>{resumeData.personalInfo.email}</span>}
                        {resumeData.personalInfo?.phone && <span>{resumeData.personalInfo.phone}</span>}
                        {resumeData.personalInfo?.location && <span>{resumeData.personalInfo.location}</span>}
                        {resumeData.personalInfo?.linkedin && <span>{resumeData.personalInfo.linkedin}</span>}
                    </div>
                </div>

                {/* Summary */}
                {resumeData.personalInfo?.summary && (
                    <section>
                        <p className="text-gray-700 leading-relaxed text-lg font-light">{resumeData.personalInfo.summary}</p>
                    </section>
                )}

                {/* Experience */}
                {resumeData.experience && resumeData.experience.length > 0 && (
                    <section>
                        <h2 className="text-sm font-semibold text-gray-800 uppercase tracking-wider mb-6">Experience</h2>
                        <div className="space-y-6">
                            {resumeData.experience.map((job, index) => (
                                <div key={index}>
                                    <div className="flex justify-between items-baseline mb-2">
                                        <h3 className="text-lg font-light text-gray-800">{job.position}</h3>
                                        <span className="text-sm text-gray-500">{job.startDate} — {job.endDate || 'Present'}</span>
                                    </div>
                                    <p className="text-gray-600 mb-3">{job.company} {job.location && `, ${job.location}`}</p>
                                    {job.description && (
                                        <div className="text-gray-700 text-sm leading-relaxed">
                                            {job.description.split('\n').map((bullet, i) => (
                                                <p key={i} className="mb-2">{bullet}</p>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Education */}
                    {resumeData.education && resumeData.education.length > 0 && (
                        <section>
                            <h2 className="text-sm font-semibold text-gray-800 uppercase tracking-wider mb-4">Education</h2>
                            <div className="space-y-4">
                                {resumeData.education.map((edu, index) => (
                                    <div key={index}>
                                        <h3 className="font-light text-gray-800">{edu.degree}</h3>
                                        <p className="text-gray-600 text-sm">{edu.school}</p>
                                        <p className="text-gray-500 text-sm">{edu.graduationDate}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Skills */}
                    {resumeData.skills && resumeData.skills.length > 0 && (
                        <section>
                            <h2 className="text-sm font-semibold text-gray-800 uppercase tracking-wider mb-4">Skills</h2>
                            <div className="space-y-2">
                                {resumeData.skills.map((skill, index) => (
                                    <p key={index} className="text-gray-700 text-sm font-light">{skill}</p>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
    <div className="bg-white w-[8.5in] min-h-[11in] mx-auto shadow-lg" style={{ transform: `scale(${scale})`, transformOrigin: 'top center' }}>
        <div className="p-8 space-y-6">
            {/* Header */}
            <div className="text-center border-b-2 border-gray-300 pb-6">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">{resumeData.personalInfo?.fullName || 'Your Name'}</h1>
                <p className="text-lg text-gray-600 mb-4">{resumeData.personalInfo?.title || 'Professional Title'}</p>
                <div className="flex justify-center flex-wrap gap-4 text-sm text-gray-600">
                    {resumeData.personalInfo?.email && <span>{resumeData.personalInfo.email}</span>}
                    {resumeData.personalInfo?.phone && <span>{resumeData.personalInfo.phone}</span>}
                    {resumeData.personalInfo?.location && <span>{resumeData.personalInfo.location}</span>}
                </div>
            </div>

            {/* Summary */}
            {resumeData.personalInfo?.summary && (
                <section>
                    <h2 className="text-lg font-bold text-gray-800 mb-3">PROFESSIONAL SUMMARY</h2>
                    <p className="text-gray-700 leading-relaxed">{resumeData.personalInfo.summary}</p>
                </section>
            )}

            {/* Experience */}
            {resumeData.experience && resumeData.experience.length > 0 && (
                <section>
                    <h2 className="text-lg font-bold text-gray-800 mb-3">PROFESSIONAL EXPERIENCE</h2>
                    <div className="space-y-4">
                        {resumeData.experience.map((job, index) => (
                            <div key={index}>
                                <div className="flex justify-between items-start mb-1">
                                    <h3 className="text-base font-semibold text-gray-800">{job.position}</h3>
                                    <span className="text-sm text-gray-600">{job.startDate} - {job.endDate || 'Present'}</span>
                                </div>
                                <p className="text-gray-600 font-medium mb-2">{job.company} {job.location && `• ${job.location}`}</p>
                                {job.description && (
                                    <ul className="list-disc list-inside text-gray-700 space-y-1 text-sm">
                                        {job.description.split('\n').map((bullet, i) => (
                                            <li key={i}>{bullet}</li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Education */}
            {resumeData.education && resumeData.education.length > 0 && (
                <section>
                    <h2 className="text-lg font-bold text-gray-800 mb-3">EDUCATION</h2>
                    <div className="space-y-2">
                        {resumeData.education.map((edu, index) => (
                            <div key={index} className="flex justify-between">
                                <div>
                                    <h3 className="font-semibold text-gray-800">{edu.degree}</h3>
                                    <p className="text-gray-600">{edu.school}</p>
                                </div>
                                <span className="text-sm text-gray-600">{edu.graduationDate}</span>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Skills */}
            {resumeData.skills && resumeData.skills.length > 0 && (
                <section>
                    <h2 className="text-lg font-bold text-gray-800 mb-3">SKILLS</h2>
                    <p className="text-gray-700">{resumeData.skills.join(' • ')}</p>
                </section>
            )}
        </div>
    </div>

    return (
        <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Resume Preview</h3>
                <div className="flex items-center space-x-2">
                    <button
                        onClick={() => setScale(Math.max(0.3, scale - 0.1))}
                        className="px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors"
                    >
                        -
                    </button>
                    <span className="text-sm text-gray-600">{Math.round(scale * 100)}%</span>
                    <button
                        onClick={() => setScale(Math.min(1, scale + 0.1))}
                        className="px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors"
                    >
                        +
                    </button>
                </div>
            </div>

            <div className="overflow-auto max-h-[600px] border rounded-lg">
                {template === "creative" ? renderCreativeTemplate() :
                    template === "minimal" ? renderMinimalTemplate() :
                        template === "classic" ? renderClassicTemplate() :
                            renderModernTemplate()}
            </div>
        </div>
    );
}