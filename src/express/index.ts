import cors from 'cors';
import 'dotenv/config';
import express from 'express';
import { authRouter } from './router/auth';
import { movieRouter } from './router/movies';
import { actorRouter } from './router/actors';
import { checkToken } from './middlewares/checkToken';

const app = express();
app.use(cors());
app.use(express.json());

const apiRouter = express.Router();

apiRouter.use('/auth', authRouter);
apiRouter.use('/movies', checkToken, movieRouter);
apiRouter.use('/actors', checkToken, actorRouter);

app.use('/api', apiRouter);

const port = Number(process.env.PORT || 3000);
app.listen(port, () => {
  console.log(`Express Prisma API listening on port ${port}`);
});
