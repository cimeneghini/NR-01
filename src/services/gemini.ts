import { GoogleGenAI, Type } from "@google/genai";
import { AssessmentResult, ActionPlan } from "../types";

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function generateActionPlan(assessment: AssessmentResult): Promise<Partial<ActionPlan>> {
  const prompt = `
    Com base nos resultados de uma avaliação psicossocial (NR-01), sugira um plano de ação.
    Tipo de Avaliação: ${assessment.type}
    Risco Identificado: ${assessment.overallRisk}
    Scores: ${JSON.stringify(assessment.scores)}

    O plano deve incluir:
    1. Título do plano (em português)
    2. Descrição curta (em português)
    3. Lista de ações práticas (mínimo 3, em português)
    4. Recursos recomendados (vídeos, artigos ou exercícios práticos) com URLs fictícias de exemplo.
    
    Responda em JSON.
  `;

  try {
    const result = await genAI.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            suggestedActions: { type: Type.ARRAY, items: { type: Type.STRING } },
            resources: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  type: { type: Type.STRING, enum: ["video", "article", "exercise"] },
                  url: { type: Type.STRING }
                }
              }
            }
          }
        }
      }
    });

    const response = JSON.parse(result.text || '{}');
    return response;
  } catch (error) {
    console.error("Erro ao gerar plano de ação:", error);
    return {
      title: "Plano de Contingência",
      description: "Houve um erro ao gerar o plano personalizado. Siga as diretrizes gerais da NR-01.",
      suggestedActions: ["Revisar ambiente de trabalho", "Consultar especialista em saúde mental"],
      resources: []
    };
  }
}
