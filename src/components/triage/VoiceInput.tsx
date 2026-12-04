import React, { useState } from 'react';
import { Mic, MicOff, Volume2, RotateCcw, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSpeechRecognition } from '../../hooks/useSpeechRecognition';
import { useTriage } from '../../context/TriageContext';
import toast from 'react-hot-toast';

export const VoiceInput: React.FC = () => {
  const { updateFormField } = useTriage();
  const [selectedVoiceLang, setSelectedVoiceLang] = useState<string>('en-IN');

  const {
    isListening,
    transcript,
    interimTranscript,
    audioLevel,
    error,
    isSupported,
    startListening,
    stopListening,
    resetTranscript
  } = useSpeechRecognition({
    lang: selectedVoiceLang,
    onTranscript: (newTranscript) => {
      updateFormField('query', newTranscript);
    }
  });

  const handleToggleListening = () => {
    if (!isSupported) {
      toast.error('Web Speech API is not supported in this browser. Please use text input or Chrome/Edge.');
      return;
    }
    if (isListening) {
      stopListening();
      toast.success('Voice recording stopped and transcribed!');
    } else {
      startListening();
      toast('Listening... Speak your legal dispute clearly.', { icon: '🎙️' });
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-[#e6dfd8] shadow-glass flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center border ${
                isListening
                  ? 'bg-red-600 border-red-600 text-white animate-pulse'
                  : 'bg-[#fdf6e4] border-[#e6c97a] text-[#8a5a00]'
              }`}
            >
              <Mic className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#141413]">
                Voice Legal Input
              </h3>
              <p className="text-[11px] text-[#6c6a64]">
                Browser Web Speech API (Indic)
              </p>
            </div>
          </div>

          <select
            value={selectedVoiceLang}
            onChange={(e) => setSelectedVoiceLang(e.target.value)}
            className="text-xs bg-[#faf9f5] border border-[#d4cbc0] rounded-xl px-2.5 py-1.5 text-[#141413] font-medium focus:outline-none focus:border-[#0f1c3f]"
          >
            <option value="en-IN">English (India)</option>
            <option value="hi-IN">हिन्दी (Hindi)</option>
            <option value="ta-IN">தமிழ் (Tamil)</option>
            <option value="bn-IN">বাংলা (Bengali)</option>
            <option value="te-IN">తెలుగు (Telugu)</option>
            <option value="mr-IN">मराठी (Marathi)</option>
            <option value="gu-IN">ગુજરાતી (Gujarati)</option>
            <option value="kn-IN">ಕನ್ನಡ (Kannada)</option>
          </select>
        </div>

        {/* Light Audio Waveform Visualizer */}
        <div className="my-5 p-4 rounded-2xl bg-[#faf9f5] text-[#141413] flex flex-col items-center justify-center min-h-[110px] relative overflow-hidden border border-[#e6dfd8]">
          {isListening ? (
            <div className="flex items-center gap-1.5 h-12">
              {[40, 75, 30, 90, 60, 100, 45, 80, 55, 95, 35, 70].map((height, i) => (
                <motion.div
                  key={i}
                  animate={{
                    height: [
                      `${Math.max(12, height * audioLevel)}%`,
                      `${Math.max(18, height * (0.35 + (i % 3) * 0.22))}%`,
                      `${Math.max(12, height * audioLevel)}%`
                    ]
                  }}
                  transition={{ duration: 0.35, repeat: Infinity, delay: i * 0.05 }}
                  className="w-1.5 bg-gradient-to-t from-[#0f1c3f] to-[#c28b19] rounded-full"
                />
              ))}
            </div>
          ) : (
            <div className="text-center text-xs text-[#6c6a64] flex flex-col items-center gap-1.5">
              <Volume2 className="w-5 h-5 text-[#8e8b82]" />
              <span>Click Start Voice Triage to dictate your dispute</span>
            </div>
          )}

          {isListening && (
            <span className="font-mono text-[10px] font-bold tracking-widest uppercase text-red-600 mt-2 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span>
              Recording Live Speech...
            </span>
          )}
        </div>

        {/* Transcript Box */}
        {(transcript || interimTranscript) && (
          <div className="p-3 rounded-xl bg-[#f5f0e8] border border-[#e6dfd8] text-xs text-[#141413] mb-4 max-h-24 overflow-y-auto">
            <span className="font-bold text-[#0f1c3f]">Recognized: </span>
            {transcript} <span className="text-[#6c6a64] italic">{interimTranscript}</span>
          </div>
        )}

        {error && (
          <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2 mb-4">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Control Buttons */}
      <div className="flex items-center gap-2 pt-2">
        <button
          type="button"
          onClick={handleToggleListening}
          className={`flex-1 py-3 px-4 rounded-full text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-sm ${
            isListening
              ? 'bg-red-600 hover:bg-red-700 text-white'
              : 'bg-[#0f1c3f] hover:bg-[#1a2c5e] text-white'
          }`}
        >
          {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4 text-[#f5d76e]" />}
          <span>{isListening ? 'Stop Recording' : 'Start Voice Triage'}</span>
        </button>

        {transcript && (
          <button
            type="button"
            onClick={resetTranscript}
            className="p-3 rounded-full border border-[#d4cbc0] bg-white text-[#6c6a64] hover:text-[#141413] hover:bg-[#faf9f5] transition-colors"
            title="Clear Transcript"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
export default VoiceInput;
