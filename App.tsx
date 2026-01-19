
import React, { useRef } from 'react';
import EssayTool from './components/EssayTool';
import CTASection from './components/CTASection';
import SEOContent from './components/SEOContent';

const App: React.FC = () => {
  const toolRef = useRef<HTMLDivElement>(null);

  const scrollToTool = () => {
    toolRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-dark">
      {/* Tool Dashboard Section */}
      <section ref={toolRef} id="essay-tool" className="py-12 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <header className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              AI Essay Writer
            </h1>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Generate high-quality, professional essays in seconds with our advanced AI writing tool.
            </p>
          </header>
          
          <EssayTool />
        </div>
      </section>

      {/* Call to Action Section */}
      <CTASection onCtaClick={scrollToTool} />

      {/* SEO Content Section */}
      <SEOContent />

      {/* Footer */}
      <footer className="py-8 bg-gray-50 border-t border-gray-100 mt-auto">
        <div className="container mx-auto px-4 text-center text-sm text-gray-400">
          <p>© 2025 AI Writing Solutions. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
