import express from 'express';
import path from 'path';
import db from './db/db.json' with { type: 'json' };
const __dirname = path.resolve();
const clientDir = path.join(__dirname, 'dist');
// const serverDir = path.join(__dirname, 'server');

console.log(db)
const app = express();
app.use(express.static(clientDir));
app.get('/',(req, res) => {
    res.sendFile(__dirname + '/dist/index.html');
})
app.listen(3100, () => {
    console.log('Server started on port 3100');
});