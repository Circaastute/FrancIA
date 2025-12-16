import { GoogleGenAI, Type, Modality } from "@google/genai";
import { LessonContent, CEFRLevel } from "../types";

// NOTE: In a real production app, you might want to proxy these requests 
// through a backend to keep the API key hidden.
const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

export const generateLesson = async (level: CEFRLevel, topic: string): Promise<LessonContent> => {
  const modelId = "gemini-2.5-flash"; // Good balance of speed and intelligence for structured data

  const prompt = `You are an expert French teacher. Create a comprehensive French lesson for a student at CEFR Level ${level}.
  The topic is: "${topic}".
  
  The lesson must include:
  1. A clear Introduction explaining the concept.
  2. A Vocabulary list (French, English, and an Example sentence).
  3. A detailed Grammar Explanation (use Markdown for formatting tables or lists).
  4. A Cultural Note relevant to the topic (optional but recommended).
  5. A Quiz with 3 multiple choice questions to test understanding.

  Ensure the content is appropriate for the ${level} level. For A1/A2, keep explanations simple and in English. For B1+, you can start using more French in explanations but keep it accessible.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            introduction: { type: Type.STRING },
            vocabulary: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  french: { type: Type.STRING },
                  english: { type: Type.STRING },
                  example: { type: Type.STRING }
                }
              }
            },
            grammarExplanation: { type: Type.STRING },
            culturalNote: { type: Type.STRING },
            quiz: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        text: { type: Type.STRING }
                      }
                    }
                  },
                  correctOptionId: { type: Type.STRING },
                  explanation: { type: Type.STRING }
                }
              }
            }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as LessonContent;
    }
    throw new Error("Empty response from Gemini");
  } catch (error) {
    console.error("Failed to generate lesson:", error);
    throw error;
  }
};

export const generateSpeech = async (text: string): Promise<AudioBuffer | null> => {
  if (!text) return null;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' }, // 'Kore' is a good, standard voice
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    
    if (base64Audio) {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const audioBuffer = await decodeAudioData(decode(base64Audio), audioContext);
      return audioBuffer;
    }
    return null;

  } catch (e) {
    console.error("TTS Error", e);
    return null;
  }
};

// Helper for TTS decoding
function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext
): Promise<AudioBuffer> {
  // We need to copy the data because decodeAudioData detaches the buffer
  const bufferCopy = data.buffer.slice(0); 
  return await ctx.decodeAudioData(bufferCopy);
}

export const playAudioBuffer = (buffer: AudioBuffer) => {
  const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.connect(ctx.destination);
  source.start(0);
};

export const chatWithTutor = async (history: {role: 'user' | 'model', parts: {text: string}[]}[], message: string, level: CEFRLevel): Promise<string> => {
    const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        history: history,
        config: {
            systemInstruction: `You are a helpful, patient French tutor. The user's proficiency level is ${level}. 
            Correct their mistakes gently. 
            If the user speaks English, answer in English but provide the French translation. 
            If the user speaks French, answer in simple French appropriate for ${level}.
            Keep responses concise and encouraging.`
        }
    });

    const result = await chat.sendMessage({ message });
    return result.text || "Je ne comprends pas, désolé.";
}
