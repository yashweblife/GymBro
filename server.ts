import express from 'express';

const app = express();
app.use(express.static('dist'));
app.get('/',(req, res) => {
    res.sendFile(__dirname + '/dist/index.html');
})
app.listen(3100, () => {
    console.log('Server started on port 3100');
});