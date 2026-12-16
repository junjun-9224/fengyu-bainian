/*
 * 风雨百年 · 静态展映服务
 * 零依赖 Node 静态服务器：支持 Range 请求（视频拖动进度、切画幅续播都需要），
 * 只监听 process.env.PORT，便于云端托管。
 */
'use strict';

var http = require('http');
var fs = require('fs');
var path = require('path');

var ROOT = __dirname;
var PORT = parseInt(process.env.PORT, 10) || 3000;

var TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4'
};

function send404(res) {
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not found');
}

var server = http.createServer(function (req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Allow': 'GET, HEAD', 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Method not allowed');
  }
  var pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch (e) {
    res.writeHead(400);
    return res.end('Bad request');
  }
  if (pathname === '/' || pathname === '') pathname = '/index.html';
  var file = path.normalize(path.join(ROOT, pathname));
  if (file !== ROOT && file.indexOf(ROOT + path.sep) !== 0) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.stat(file, function (err, st) {
    if (err || !st.isFile()) return send404(res);

    var ext = path.extname(file).toLowerCase();
    var headers = {
      'Content-Type': TYPES[ext] || 'application/octet-stream',
      'Accept-Ranges': 'bytes',
      'Cache-Control': ext === '.mp4' || ext === '.webp' || ext === '.jpg' || ext === '.woff'
        ? 'public, max-age=86400'
        : 'no-cache'
    };

    var range = req.headers.range;
    if (range) {
      var m = /^bytes=(\d*)-(\d*)$/.exec(String(range).trim());
      if (m && (m[1] !== '' || m[2] !== '')) {
        var start = m[1] === '' ? null : parseInt(m[1], 10);
        var end = m[2] === '' ? null : parseInt(m[2], 10);
        if (start === null) {
          start = Math.max(0, st.size - end);
          end = st.size - 1;
        }
        if (end === null || end >= st.size) end = st.size - 1;
        if (start > end || start >= st.size) {
          res.writeHead(416, { 'Content-Range': 'bytes */' + st.size });
          return res.end();
        }
        headers['Content-Range'] = 'bytes ' + start + '-' + end + '/' + st.size;
        headers['Content-Length'] = end - start + 1;
        res.writeHead(206, headers);
        if (req.method === 'HEAD') return res.end();
        return fs.createReadStream(file, { start: start, end: end }).pipe(res);
      }
    }

    headers['Content-Length'] = st.size;
    res.writeHead(200, headers);
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(file).pipe(res);
  });
});

server.on('error', function (err) {
  console.error('server error', err && err.message);
  process.exit(1);
});

server.listen(PORT, '0.0.0.0', function () {
  console.log('FY static server listening on ' + PORT);
});
