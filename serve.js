import http from 'http';
import fs from 'fs';
import path from 'path';

const PORT = 3001;

const server = http.createServer((req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // Parse URL to ignore query parameters (for dev mode cache busting)
  const url = new URL(req.url, `http://localhost:${PORT}`);
  
  if (url.pathname === '/ai-prompt-plugin.js') {
    const filePath = path.join(process.cwd(), 'dist', 'ai-prompt-plugin.js');
    const fileContent = fs.readFileSync(filePath, 'utf8');
    
    res.writeHead(200, {
      'Content-Type': 'application/javascript',
      'Cache-Control': 'no-cache',
    });
    res.end(fileContent);
  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`Plugin server running at http://localhost:${PORT}`);
  console.log(`Plugin available at: http://localhost:${PORT}/ai-prompt-plugin.js`);
});

