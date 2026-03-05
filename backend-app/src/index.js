import express from 'express';
import cors from 'cors';

const app = express();
app.use(express.json());
app.use(cors());

app.get('/api/number', (req, res) => {

    res.json({
        result: (Math.random() > 0.5) ? 42 : 13
    });
});

app.listen(8080, () => {
    console.log(`Web api is running on port ${8080}`);
});