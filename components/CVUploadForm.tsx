'use client';

import { useState } from 'react';
import { Upload, FileText, Loader } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CVUploadFormProps {
  onUpload: (file: File, candidateName: string, email: string, position: string) => void;
  isLoading?: boolean;
}

export function CVUploadForm({ onUpload, isLoading = false }: CVUploadFormProps) {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [candidateName, setCandidateName] = useState('');
  const [email, setEmail] = useState('');
  const [position, setPosition] = useState('');

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type === 'application/pdf' || droppedFile.name.endsWith('.pdf')) {
        setFile(droppedFile);
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (file && candidateName && email && position) {
      onUpload(file, candidateName, email, position);
      setFile(null);
      setCandidateName('');
      setEmail('');
      setPosition('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <label className="block text-sm font-medium text-foreground">Full Name</label>
        <input
          type="text"
          value={candidateName}
          onChange={(e) => setCandidateName(e.target.value)}
          placeholder="John Doe"
          className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
          required
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-foreground">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="john@example.com"
          className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
          required
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-foreground">Position Applied For</label>
        <select
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          required
        >
          <option value="">Select a position</option>
          <option value="Senior Software Engineer">Senior Software Engineer</option>
          <option value="Full Stack Developer">Full Stack Developer</option>
          <option value="DevOps Engineer">DevOps Engineer</option>
          <option value="Product Manager">Product Manager</option>
          <option value="UI/UX Designer">UI/UX Designer</option>
        </select>
      </div>

      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          dragActive ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'
        }`}
      >
        <input
          type="file"
          accept=".pdf"
          onChange={handleFileSelect}
          className="hidden"
          id="file-upload"
          required
        />
        <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center gap-3">
          {file ? (
            <>
              <FileText className="w-12 h-12 text-primary" />
              <div>
                <p className="text-foreground font-medium">{file.name}</p>
                <p className="text-sm text-foreground/70">File ready to upload</p>
              </div>
            </>
          ) : (
            <>
              <Upload className="w-12 h-12 text-foreground/40" />
              <div>
                <p className="text-foreground font-medium">Drag and drop your CV here</p>
                <p className="text-sm text-foreground/70">or click to browse (PDF only)</p>
              </div>
            </>
          )}
        </label>
      </div>

      <Button
        type="submit"
        disabled={!file || !candidateName || !email || !position || isLoading}
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
      >
        {isLoading ? (
          <>
            <Loader className="w-4 h-4 mr-2 animate-spin" />
            Analyzing CV...
          </>
        ) : (
          'Upload & Analyze'
        )}
      </Button>
    </form>
  );
}
