import { Router } from 'express';
import { prisma } from '../prisma';
import { checkToken } from '../middlewares/checkToken';

export const actorRouter = Router();
// actorRouter.use(checkToken)

// POST
actorRouter.post('/', async (req, res) => {
  const { name } = req.body.data || {};

  if (!name) {
    return res.status(400).json({ message: 'name is required' });
  }

  const actor = await prisma.actor.create({ data: { name } });
  return res.status(201).json(actor);
});

// GET all
actorRouter.get('/', async (_req, res) => {
  const actors = await prisma.actor.findMany({ include: { movies: true } });
  return res.json(actors);
});

// GET by id
actorRouter.get('/:id', async (req, res) => {
  const actorId = Number(req.params.id);
  if (Number.isNaN(actorId)) {
    return res.status(400).json({ message: 'Invalid actor ID' });
  }

  const actor = await prisma.actor.findUnique({
    where: { id: actorId },
    include: { movies: true },
  });

  if (!actor) {
    return res.status(404).json({ message: 'Actor not found' });
  }

  return res.json(actor);
});

// DELETE
actorRouter.delete('/:id', async (req, res) => {
  const actorId = Number(req.params.id);
  if (Number.isNaN(actorId)) {
    return res.status(400).json({ message: 'Invalid actor ID' });
  }

  const actor = await prisma.actor.findUnique({ where: { id: actorId } });
  if (!actor) {
    return res.status(404).json({ message: 'Actor not found' });
  }

  await prisma.actor.delete({ where: { id: actorId } });
  return res.json({ message: 'Actor deleted' });
});

// PUT
actorRouter.put('/:id', async (req, res) => {
  const actorId = Number(req.params.id);
  if (Number.isNaN(actorId)) {
    return res.status(400).json({ message: 'Invalid actor ID' });
  }

  const actor = await prisma.actor.findUnique({ where: { id: actorId } });
  if (!actor) {
    return res.status(404).json({ message: 'Actor not found' });
  }

  const { name } = req.body.data || {};

  const updatedActor = await prisma.actor.update({
    where: { id: actorId },
    data: { name },
  });

  return res.json(updatedActor);
});
