import express from 'express';
import bodyParser from 'body-parser';
import UserRoute from './routes/user.routes'
// import us  `
const app = express();
app.use(bodyParser.json());

app.use('/api',UserRoute)


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
