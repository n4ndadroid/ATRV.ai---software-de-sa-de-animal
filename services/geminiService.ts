import { GoogleGenAI, Type } from "@google/genai";
import { PatientData, TriageReport, UrgencyLevel } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeTriage = async (data: PatientData): Promise<TriageReport> => {
  const model = "gemini-2.5-flash";

  const prompt = `
    Atue como um Especialista em Triagem Veterinária de alto nível (ATRV).
    Analise o seguinte caso clínico:
    
    Espécie: ${data.species}
    Raça: ${data.breed}
    Idade: ${data.age}
    Peso: ${data.weight} kg
    Sintomas Principais: ${data.symptoms}
    Duração dos Sintomas: ${data.duration}

    Tarefa:
    1. Determine o Nível de Urgência baseado em protocolos veterinários (ex: A CRASH PLAN).
       - EMERGENCY: Risco de vida iminente, dificuldade respiratória, convulsão, hemorragia ativa, dilatação gástrica, trauma grave.
       - URGENT: Requer atenção em até 24h. Vômitos frequentes, diarreia com sangue, dor moderada, febre, inapetência > 24h.
       - NON_URGENT: Pode aguardar consulta de rotina. Problemas de pele leves, claudicação leve crônica, dúvidas de comportamento.
    2. Gere 3 a 5 diagnósticos diferenciais prováveis.
    3. Forneça uma recomendação de ação clara para o proprietário.

    IMPORTANTE: Seja conservador. Na dúvida, aumente a urgência.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        systemInstruction: "Você é um software de triagem veterinária seguro e ético. Suas respostas devem ser estruturadas e sempre priorizar a segurança do paciente.",
        temperature: 0.2, // Baixa temperatura para respostas mais consistentes e menos criativas
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            urgencyLevel: {
              type: Type.STRING,
              enum: [UrgencyLevel.EMERGENCY, UrgencyLevel.URGENT, UrgencyLevel.NON_URGENT],
              description: "Classificação de risco",
            },
            title: {
              type: Type.STRING,
              description: "Título curto para o estado do paciente (ex: Emergência Médica)",
            },
            recommendation: {
              type: Type.STRING,
              description: "Ação imediata recomendada ao proprietário",
            },
            reasoning: {
              type: Type.STRING,
              description: "Breve explicação do porquê desta classificação de urgência",
            },
            differentials: {
              type: Type.ARRAY,
              description: "Lista de 3 a 5 possíveis condições",
              items: {
                type: Type.OBJECT,
                properties: {
                  condition: { type: Type.STRING },
                  probability: { type: Type.STRING, description: "Alta, Média ou Baixa" },
                  description: { type: Type.STRING, description: "Breve descrição leiga da condição" },
                },
                required: ["condition", "probability", "description"],
              },
            },
            disclaimer: {
              type: Type.STRING,
              description: "Texto legal padrão de isenção de responsabilidade.",
            },
          },
          required: ["urgencyLevel", "title", "recommendation", "reasoning", "differentials", "disclaimer"],
        },
      },
    });

    const result = JSON.parse(response.text || "{}");
    
    // Fallback disclaimer formatting if AI creates a generic one
    result.disclaimer = "IMPORTANTE: Este relatório é gerado por inteligência artificial e NÃO substitui uma consulta veterinária profissional. O ATRV é uma ferramenta de auxílio à decisão. Se o animal parecer estar piorando, procure um veterinário imediatamente independente deste resultado.";

    return result as TriageReport;
  } catch (error) {
    console.error("Erro na triagem:", error);
    throw new Error("Falha ao processar a triagem veterinária. Por favor, tente novamente ou procure um veterinário imediatamente.");
  }
};