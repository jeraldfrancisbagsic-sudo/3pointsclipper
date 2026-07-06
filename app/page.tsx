"use client";

import { useState } from "react";
import { Upload, Film, Scissors, Download } from "lucide-react";

export default function Home() {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState<string>("");
  const [processing, setProcessing] = useState(false);
  const [clips, setClips] = useState<string[]>([]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setVideoFile(file);
      setVideoUrl(URL.createObjectURL(file));
    }
  };

  const handleProcess = async () => {
    if (!videoFile) return;

    setProcessing(true);
    
    // Simulate processing - In production, this would call backend API
    // that uses AI to detect and clip based on Secretary Aguda's speaking segments
    setTimeout(() => {
      // Mock clips - In production, these would be actual video clips
      setClips([
        "clip_001.mp4",
        "clip_002.mp4",
        "clip_003.mp4",
      ]);
      setProcessing(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Scissors className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">3PointsClipper</h1>
              <p className="text-sm text-gray-600">Auto-clip videos based on Secretary Henry Aguda</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
                <Upload className="w-6 h-6" />
                Upload Video
              </h2>

              <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-indigo-500 transition cursor-pointer">
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="video-upload"
                />
                <label htmlFor="video-upload" className="cursor-pointer">
                  <Film className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-700 font-medium mb-2">
                    {videoFile ? videoFile.name : "Click to upload video"}
                  </p>
                  <p className="text-sm text-gray-500">
                    Supports MP4, MOV, AVI, and more
                  </p>
                </label>
              </div>

              {videoUrl && (
                <div className="mt-6">
                  <p className="text-sm font-medium text-gray-700 mb-2">Preview:</p>
                  <video
                    src={videoUrl}
                    controls
                    className="w-full rounded-lg"
                  />
                </div>
              )}

              <button
                onClick={handleProcess}
                disabled={!videoFile || processing}
                className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 flex items-center justify-center gap-2"
              >
                {processing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Scissors className="w-5 h-5" />
                    Auto-Clip Video
                  </>
                )}
              </button>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="text-sm font-semibold text-blue-900 mb-2">How it works:</h3>
              <ol className="text-sm text-blue-800 space-y-2 list-decimal list-inside">
                <li>Upload your video file</li>
                <li>AI detects Secretary Henry Aguda&apos;s speaking segments</li>
                <li>Automatically creates clips based on key points</li>
                <li>Download individual clips or combined highlight reel</li>
              </ol>
            </div>
          </div>

          {/* Clips Section */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
                <Download className="w-6 h-6" />
                Generated Clips ({clips.length})
              </h2>

              {clips.length === 0 ? (
                <div className="text-center py-12">
                  <Scissors className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No clips yet</p>
                  <p className="text-sm text-gray-400 mt-1">
                    Upload and process a video to generate clips
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {clips.map((clip, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                            <Film className="w-5 h-5 text-indigo-600" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{clip}</p>
                            <p className="text-sm text-gray-500">Clip {index + 1} • 00:45</p>
                          </div>
                        </div>
                        <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition">
                          Download
                        </button>
                      </div>
                    </div>
                  ))}

                  <button className="w-full mt-4 px-4 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition">
                    Download All Clips
                  </button>
                </div>
              )}
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
              <h3 className="text-sm font-semibold text-yellow-900 mb-2">⚡ Pro Tip:</h3>
              <p className="text-sm text-yellow-800">
                For best results, use videos with clear audio and minimal background noise. 
                The AI works best when Secretary Aguda is the primary speaker.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
