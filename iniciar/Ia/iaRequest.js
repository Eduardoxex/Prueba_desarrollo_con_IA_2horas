import "dotenv/config";
import { GoogleGenerativeAI } from '@google/generative-ai';



const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY);
console.log("API Key length:", process.env.GOOGLE_GEMINI_API_KEY.length);
const modelo = genAI.getGenerativeModel({model: 'models/gemini-flash-latest'
 });



export const  requestToGenAI = async (textoUsuario) =>{

            const prompt = `
            Actúa como un analista de soporte técnico. 
            Analiza el siguiente texto y extrae la información en formato JSON:
            Texto: "${textoUsuario}"
            
            Formato esperado:
            {
                "category": "Soporte" | "Facturación" | "Logística",
                "priority": "Alta" | "Media" | "Baja",
                "key_issues": ["problema 1", "problema 2"],
                "next_actions": ["acción 1", "acción 2"]
            }
                solo responde el JSON sin texto adicional.
        `;

try {    
    const response = await modelo.generateContent(prompt);
    console.log("Raw response:", response);
// Antes: const jsonResponse = JSON.parse(response.text);
// Después:
const jsonResponse = JSON.parse(response.response.text());    
console.log("Parsed JSON response:", jsonResponse);
    return jsonResponse;
  } catch (error) {
    console.error("Error generating content:", error);
    return error; // Devuelve el error para que pueda ser manejado por el controlador
    throw error;
  }


}