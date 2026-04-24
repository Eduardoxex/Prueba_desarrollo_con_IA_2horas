import {pool} from "../db/conextion.js";
import {requestToGenAI} from "../Ia/iaRequest.js";


export  const saveInformation = async (text) =>{


    try {
        const genAIResponse = await requestToGenAI(text);
        console.log("GenAI Response in saveInfo:", genAIResponse);  
        if(!genAIResponse || !genAIResponse.raw_text) {
        const { category, priority, key_issues, next_actions} = genAIResponse;

        const query = `
            INSERT INTO tickets (raw_text, category, priority, key_issues, next_actions)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING id
        `;
        const values = [text, category, priority, JSON.stringify(key_issues), JSON.stringify(next_actions)];
        const result = await pool.query(query, values);
        console.log("Data saved to database with ID:", result.rows[0].id);}
        else{
            console.error("Invalid GenAI response format:", genAIResponse);
            return null; // O maneja el error según sea necesario
        }
    }   catch (error) { 
        console.error("Error in saveInfo:", error);
    }
}