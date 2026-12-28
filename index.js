// Local server that answers like Vercel does with vercel.json
const express = require('express');
const path = require('path');
const { redirects } = require('./vercel.json');
const app = express();
const dist = path.join(__dirname, 'client/dist');

redirects.forEach(({ source, destination, statusCode }) => {
    app.get(source, (req, res) => res.redirect(statusCode, destination));
});

// /projects is projects.html, even though there is also a projects folder
const files = express.static(dist, { redirect: false });
app.use((req, res, next) => {
    const url = req.url;
    if (/^\/[^.?]+(\?|$)/.test(url)) req.url = url.replace(/^([^?]+?)\/?(\?|$)/, '$1.html$2');
    files(req, res, () => { req.url = url; next(); });
});

app.use((req, res) => res.status(404).sendFile(path.join(dist, '404.html')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`listening at localhost: ${PORT}`));
