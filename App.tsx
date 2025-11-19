import React, { useState } from 'react';
import Header from './components/Header';
import ConfigPanel from './components/ConfigPanel';
import CodeDisplay from './components/CodeDisplay';
import { BotConfig, DEFAULT_CONFIG } from './types';
import { generatePineScript } from './services/gemini';

const App: React.FC = () => {
  const [config, setConfig] = useState<BotConfig>(DEFAULT_CONFIG);
  const [generatedCode, setGeneratedCode] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setGeneratedCode(''); 
    try {
      const code = await generatePineScript(config);
      setGeneratedCode(code);
    } catch (error) {
      console.error("Failed to generate", error);
      setGeneratedCode("// Error generating script. Please check your API Key and try again.\n// " + String(error));
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] flex flex-col font-sans text-slate-200">
      <Header />
      
      {/* 
        Responsive Layout:
        - Mobile: Flex column, auto height, natural scrolling.
        - Desktop (lg): Grid with 12 columns, fixed height minus header, no window scroll (internal scrolls).
      */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 gap-6 flex flex-col lg:grid lg:grid-cols-12 lg:overflow-hidden lg:h-[calc(100vh-80px)]">
        
        {/* Left Sidebar - Configuration */}
        <section className="lg:col-span-4 flex flex-col lg:h-full order-1">
           <ConfigPanel 
             config={config} 
             setConfig={setConfig} 
             onGenerate={handleGenerate}
             isGenerating={isGenerating}
           />
        </section>

        {/* Right Content - Code Display */}
        <section className="lg:col-span-8 flex flex-col min-h-[500px] lg:min-h-0 lg:h-full order-2">
          <CodeDisplay code={generatedCode} isLoading={isGenerating} />
        </section>
      </main>
    </div>
  );
};

export default App;