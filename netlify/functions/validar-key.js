const { Client } = require('pg');

exports.handler = async (event) => {
    // 1. Recibe la clave que el usuario escribió en tu web estática
    const { apiKey } = JSON.parse(event.body);

    // 2. Se conecta usando la variable invisible que configuraste en el panel
    const client = new Client({
        connectionString: process.env.DATABASE_URL 
    });

    try {
        await client.connect();
        
        // 3. Busca en tu tabla de Railway si esa clave existe
        const res = await client.query('SELECT * FROM api_keys WHERE clave = $1', [apiKey]);
        await client.end();

        // 4. Si la encuentra, le dice a la web: "¡Adelante, desbloquea la IA!"
        if (res.rows.length > 0) {
            return { statusCode: 200, body: JSON.stringify({ valido: true }) };
        } else {
            return { statusCode: 200, body: JSON.stringify({ valido: false }) };
        }
    } catch (error) {
        return { statusCode: 500, body: JSON.stringify({ error: error.message }) };
    }
};
