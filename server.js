/**
 * AeroGrammar - Local HTTP Server
 * Chạy bằng lệnh: node server.js
 * Sau đó mở: http://localhost:3000
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 3000;
const ROOT = __dirname;

const MIME_TYPES = {
    'html': 'text/html; charset=utf-8',
    'css':  'text/css; charset=utf-8',
    'js':   'application/javascript; charset=utf-8',
    'mjs':  'application/javascript; charset=utf-8',
    'pdf':  'application/pdf',
    'json': 'application/json; charset=utf-8',
    'png':  'image/png',
    'jpg':  'image/jpeg',
    'jpeg': 'image/jpeg',
    'gif':  'image/gif',
    'svg':  'image/svg+xml',
    'ico':  'image/x-icon',
    'woff': 'font/woff',
    'woff2':'font/woff2',
    'ttf':  'font/ttf',
};

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url);
    let pathname = parsedUrl.pathname;
    
    // Default to index.html
    if (pathname === '/') pathname = '/index.html';
    
    const filePath = path.join(ROOT, pathname);
    const ext = path.extname(filePath).slice(1).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(filePath, (err, data) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                res.end(`404 Not Found: ${pathname}`);
            } else {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end(`500 Internal Server Error`);
            }
            return;
        }
        
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
        res.setHeader('Cache-Control', 'no-cache');
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
    });
});

server.listen(PORT, () => {
    console.log('\n==========================================');
    console.log('  AeroGrammar Server dang chay!');
    console.log('==========================================');
    console.log(`  URL: http://localhost:${PORT}`);
    console.log('  Nhan Ctrl+C de dung server.');
    console.log('==========================================\n');
    
    // Try to open browser automatically
    const { exec } = require('child_process');
    exec(`start http://localhost:${PORT}`);
});

server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`\n[LOI] Cong ${PORT} da duoc su dung!`);
        console.error(`Hay doi cong khac hoac dong chuong trinh dang dung cong ${PORT}.\n`);
    } else {
        console.error('Server error:', err);
    }
    process.exit(1);
});
