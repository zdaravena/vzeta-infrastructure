const http = require('http');
const PORT = 3000;


const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>VZeta - Sistemas y Operaciones</title>
            <style>
                body { font-family: Arial, sans-serif; background-color: #f4f6f9; color: #333; text-align: center; padding-top: 50px; }
                .container { background: white; padding: 40px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); display: inline-block; }
                h1 { color: #0066cc; }
                .status { color: #2ecc71; font-weight: bold; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>🏢 Corporativo VZeta</h1>
                <p>Optimización de procesos de despliegue finalizada.</p>
                <p>Estado de la Aplicación: <span class="status">ONLINE (Contenedor Activo)</span></p>
                <small>Infraestructura de Aplicaciones I - Duoc UC</small>
            </div>
        </body>
        </html>
    `);
});


server.listen(PORT, () => {
    console.log(`Aplicación simple corriendo en el puerto ${PORT}`);
});
