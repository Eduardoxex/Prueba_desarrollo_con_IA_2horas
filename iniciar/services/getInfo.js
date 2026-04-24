import {pool} from "../db/conextion.js";


export const getInformation = async () => {

    try {
        const query = 'SELECT * FROM tickets ORDER BY created_at DESC';
        const result = await pool.query(query);
        return result.rows;


    }
    catch (error) {
        console.error("Error in getInformation:", error);
        throw error; // Propaga el error para que pueda ser manejado por el controlador
    }
};