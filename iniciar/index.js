import express from 'express';
import cors from 'cors';
import {saveInformation} from './services/saveInfo.js';
import {getInformation} from './services/getInfo.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
    res.send("por el momento todo parece estar funcionando correctamente");
});


app.post('/process-request', async (req, res) => {

    try{
        const { text } = req.body;
        console.log("Received text:", text);
        const result = await saveInformation(text);
        if (result) {
            res.json({ message: "Request processed successfully", result });
        } else {
            res.status(400).json({ error: "Failed to process request" });
        }

    }catch(error){
        console.error("Error processing request:", error);
        res.status(500).json({ error: "Error processing request" });
    }});


    app.get('/api/submissions', async (req, res) => {
        try {
            // Aqí deberías implementar la lógica para obtener las solicitudes procesadas desde tu base de datos}
            const submissions = await getInformation();
            res.json(submissions);
        } catch (error) {
            console.error("Error fetching submissions:", error);
            throw error; // Propaga el error para que pueda ser manejado por el controlador
        }});


app.listen(3000, () => {
    console.log('Servidor iniciado en el puerto 3000');
});