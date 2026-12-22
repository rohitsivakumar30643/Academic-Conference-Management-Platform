import React, { useState, useRef } from 'react';
import { 
  Upload, File, X, CheckCircle, AlertCircle, 
  Download, Eye, EyeOff, Trash2, Plus,
  FileText, Calendar, Clock
} from 'lucide-react';
import { paperService } from '../services/api';

const PaperUpload = ({ paperId, onUploadSuccess }) => {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const fileInputRef = useRef(null);

  const handleFileSelect = (selectedFiles) => {
    const validFiles = Array.from(selectedFiles).filter(file => {
      // Accept PDFs and common document formats
      const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      const maxSize = 10 * 1024 * 1024; // 10MB
      
      return allowedTypes.includes(file.type) && file.size <= maxSize;
    });

    setFiles(validFiles);
    setError('');
  };

  const handleUpload = async () => {
    if (files.length === 0) {
      setError('Please select at least one file to upload');
      return;
    }

    setUploading(true);
    setError('');
    setSuccess('');

    try {
      const uploadPromises = files.map(async (file, index) => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('paperId', paperId);
        formData.append('title', file.name);
        formData.append('isMain', index === 0); // First file is main

        // Simulate progress
        const progressInterval = setInterval(() => {
          setUploadProgress(prev => ({
            ...prev,
            [file.name]: Math.min(prev[file.name] + 10, 90)
          }));
        }, 200);

        const response = await fetch('http://localhost:8082/api/files/upload-paper', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
          },
          body: formData
        });

        clearInterval(progressInterval);
        setUploadProgress(prev => ({ ...prev, [file.name]: 100 }));

        if (!response.ok) {
          throw new Error('Upload failed');
        }

        const result = await response.json();
        return result;
      });

      const results = await Promise.all(uploadPromises);
      
      setSuccess(`Successfully uploaded ${results.length} file(s)`);
      onUploadSuccess(results.map(r => r.file));
      setFiles([]);
      setUploadProgress({});

    } catch (err) {
      setError(err.message || 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const m = 1024 * 1024;
    const g = 1024 * 1024 * 1024;

    if (bytes < k) return bytes + ' B';
    if (bytes < m) return (bytes / k).toFixed(2) + ' KB';
    if (bytes < g) return (bytes / m).toFixed(2) + ' MB';
    return (bytes / g).toFixed(2) + ' GB';
  };

  const getFileIcon = (fileName) => {
    const extension = fileName.split('.').pop().toLowerCase();
    switch (extension) {
      case 'pdf': return <FileText className="w-8 h-8 text-red-500" />;
      case 'doc':
      case 'docx': return <FileText className="w-8 h-8 text-blue-500" />;
      case 'txt': return <FileText className="w-8 h-8 text-gray-500" />;
      default: return <File className="w-8 h-8 text-gray-500" />;
    }
  };

  const removeFile = (indexToRemove) => {
    setFiles(files.filter((_, index) => index !== indexToRemove));
  };

  const clearAll = () => {
    setFiles([]);
    setError('');
    setSuccess('');
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center">
            <FileText className="w-6 h-6 text-blue-600 mr-3" />
            <h3 className="text-lg font-medium text-gray-900">Paper Submission</h3>
            <div className="ml-auto text-sm text-gray-500">
              Max file size: 10MB • PDF, DOC, DOCX, TXT
            </div>
          </div>
        </div>

        {/* Success Message */}
        {success && (
          <div className="m-4 p-4 bg-green-50 border border-green-200 rounded-md">
            <div className="flex items-center">
              <CheckCircle className="w-5 h-5 text-green-400 mr-2" />
              <span className="text-green-800">{success}</span>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="m-4 p-4 bg-red-50 border border-red-200 rounded-md">
            <div className="flex items-center">
              <AlertCircle className="w-5 h-5 text-red-400 mr-2" />
              <span className="text-red-800">{error}</span>
            </div>
          </div>
        )}

        {/* Upload Area */}
        <div className="p-6">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
            <div className="text-center">
              <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Files
                </label>
                <div className="flex justify-center">
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept=".pdf,.doc,.docx,.txt"
                    onChange={(e) => handleFileSelect(e.target.files)}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-6 py-3 bg-blue-600 text-white rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={uploading}
                  >
                    <Plus className="w-5 h-5 mr-2" />
                    {uploading ? 'Uploading...' : 'Choose Files'}
                  </button>
                </div>
              </div>

              {/* File List */}
              {files.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-sm font-medium text-gray-700 mb-3">Selected Files:</h4>
                  <div className="space-y-2">
                    {files.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                        <div className="flex items-center flex-1">
                          {getFileIcon(file.name)}
                          <div className="ml-3 flex-1">
                            <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                            <p className="text-xs text-gray-500">
                              {formatFileSize(file.size)}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => removeFile(index)}
                            className="text-red-600 hover:text-red-800 p-1"
                            disabled={uploading}
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Upload Progress */}
          {uploading && (
            <div className="mt-4">
              <h4 className="text-sm font-medium text-gray-700 mb-3">Upload Progress:</h4>
              <div className="space-y-2">
                {files.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                    <div className="flex items-center flex-1">
                      <div className="w-8 h-8 bg-gray-200 rounded-full mr-3">
                        {getFileIcon(file.name)}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                        <div className="mt-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs text-gray-500">Uploading...</span>
                            <span className="text-xs text-gray-700">
                              {uploadProgress[file.name] || 0}%
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${uploadProgress[file.name] || 0}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                      <div className="text-xs text-gray-500">
                        {uploadProgress[file.name] || 0}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="px-6 pb-6 flex justify-between">
          <button
            onClick={handleUpload}
            disabled={files.length === 0 || uploading}
            className="flex-1 mr-4 px-4 py-2 bg-blue-600 text-white rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {uploading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Uploading Files...
              </>
            ) : (
              <>
                <Upload className="w-4 h-4 mr-2" />
                Upload {files.length} File{files.length === 1 ? '' : 's'}
              </>
            )}
          </button>

          {files.length > 0 && (
            <button
              onClick={clearAll}
              disabled={uploading}
              className="px-4 py-2 bg-gray-600 text-white rounded-md shadow-sm hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Clear All
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaperUpload;
