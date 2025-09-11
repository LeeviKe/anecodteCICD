import jsonServer from 'json-server';

const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

const PORT = process.env.PORT || 3001;

const validator = (req, res, next) => {
  const { content } = req.body;

  if (req.method === 'POST' && (!content || content.length < 5)) {
    return res
      .status(400)
      .json({ error: 'too short anecdote, must have length 5 or more' });
  }

  next();
};

server.use(middlewares);
server.use(jsonServer.bodyParser);
server.use(validator);

server.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

server.use(router);

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
