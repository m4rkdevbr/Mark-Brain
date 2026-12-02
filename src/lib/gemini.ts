import { GoogleGenAI, Type, Modality, ThinkingLevel } from "@google/genai";

let aiInstance: GoogleGenAI | null = null;

export function getGeminiAI(): GoogleGenAI {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
}

export type ChatTurn = { role: 'user' | 'model'; text: string };

const CHAT_MODEL = process.env.GEMINI_CHAT_MODEL || "gemini-3.1-pro-preview";
const SYSTEM_PROMPT =
  "You are Aurora, a personal AI workspace assistant. Be concise, cite which skill or agent you would use, and ask before taking actions.";

/** Sends a message with the prior turns so Aurora keeps the conversation context. */
export async function generateChatResponse(message: string, history: ChatTurn[] = []) {
  const ai = getGeminiAI();
  const chat = ai.chats.create({
    model: CHAT_MODEL,
    config: { systemInstruction: SYSTEM_PROMPT },
    history: history.map((turn) => ({ role: turn.role, parts: [{ text: turn.text }] })),
  });
  const response = await chat.sendMessage({ message });
  return response.text ?? "";
}

export async function editImage(imageBytes: string, mimeType: string, prompt: string) {
  const ai = getGeminiAI();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            data: imageBytes,
            mimeType: mimeType,
          },
        },
        {
          text: prompt,
        },
      ],
    },
  });
  
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
}

export async function generateImage(prompt: string, size: "1K" | "2K" | "4K" = "1K") {
  const ai = getGeminiAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: {
      parts: [
        {
          text: prompt,
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1",
        imageSize: size
      }
    },
  });
  
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
}

export async function generateVideo(prompt: string, imageBytes?: string, mimeType?: string) {
  const ai = getGeminiAI();
  const params: any = {
    model: 'veo-3.1-fast-generate-preview',
    prompt: prompt,
    config: {
      numberOfVideos: 1,
      resolution: '1080p',
      aspectRatio: '16:9'
    }
  };
  
  if (imageBytes && mimeType) {
    params.image = {
      imageBytes: imageBytes,
      mimeType: mimeType,
    };
  }
  
  let operation = await ai.models.generateVideos(params);
  
  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 10000));
    operation = await ai.operations.getVideosOperation({operation: operation});
  }
  
  return operation.response?.generatedVideos?.[0]?.video?.uri;
}

export async function searchGrounding(query: string) {
  const ai = getGeminiAI();
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: query,
    config: {
      tools: [{ googleSearch: {} }],
    },
  });
  
  return {
    text: response.text,
    chunks: response.candidates?.[0]?.groundingMetadata?.groundingChunks
  };
}

export async function fastResponse(query: string) {
  const ai = getGeminiAI();
  const response = await ai.models.generateContent({
    model: "gemini-3.1-flash-lite-preview",
    contents: query,
  });
  return response.text;
}
