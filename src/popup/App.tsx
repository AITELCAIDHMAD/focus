import { Button, Input } from 'antd';
import { useState } from 'react';
import './App.css';

const { TextArea } = Input;

export default function App() {

  const [jobPost, setJobPost] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatingMessage, setGeneratingMessage] = useState(0);

  const messages = [
    "Analyzing job requirements",
    "Extracting key skills from job post",
    "Matching your experience to requirements",
    "Optimizing resume structure",
    "Highlighting relevant achievements",
  ];

  const handleGenerate = () => {
    setIsGenerating(true);
    setGeneratingMessage(0);
    window.open('https://atsresumebuilderai.com/resume?utm_source=extension-generate', '_blank');
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-lg shadow-lg w-[400px] min-h-[400px] flex flex-col">
      <h1 className="text-2xl font-bold text-gray-800 mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent flex items-center gap-2">
        <img src="/images/icon300.png" alt="ATS Resume Builder" className="w-10 h-10" />
        <span>ATS Resume Builder</span>
      </h1>

      <TextArea
        value={jobPost}
        onChange={(e) => setJobPost(e.target.value)}
        placeholder="Paste the job posting here..."
        autoSize={{ minRows: 10, maxRows: 20 }}
        className="w-full mb-4 rounded-lg border-2 border-blue-200 focus:border-blue-400 transition-colors"
        disabled={isGenerating}
      />
      {isGenerating && (
        <div className="mt-8 text-center space-y-6 flex-1 flex flex-col justify-center">
          <p className="text-sm text-gray-600 dark:text-gray-400 italic px-4">
            This may take a few moments as we analyze the job posting and generate your tailored resume...
          </p>
          <div className="relative mx-auto w-20 h-20">
            <div className="absolute inset-0 animate-spin rounded-full border-4 border-blue-100 dark:border-blue-900 border-t-blue-500 dark:border-t-blue-400"></div>
            <div className="absolute inset-1 animate-spin rounded-full border-4 border-blue-50 dark:border-blue-800/50 border-t-blue-400 dark:border-t-blue-300 opacity-50"></div>
          </div>

          <p className="text-xl font-semibold text-blue-600 dark:text-blue-300 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-300 bg-clip-text text-transparent px-4">
            {messages[generatingMessage]}
          </p>
        </div>
      )}
      <div className="flex justify-end gap-2 mt-auto pt-4">

        <div className="flex-1 text-left">
          <p className="text-xs text-gray-600">
            <a
              href="https://atsresumebuilderai.com/resume?utm_source=extension"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 underline"
            >
              <span className="font-medium">Note:</span> Setup your default resume first
            </a>
          </p>
        </div>

        <Button
          type="primary"
          onClick={handleGenerate}
          disabled={!jobPost.trim() || isGenerating}
          loading={isGenerating}
          className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 border-none shadow-md hover:shadow-lg transition-all duration-200 font-semibold"
        >
          {isGenerating ? 'Generating...' : 'Generate Resume'}
        </Button>
      </div>
    </div>
  )
}
