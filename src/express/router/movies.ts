import { Router } from 'express';
import { prisma } from '../prisma';

export const movieRouter = Router();

// POST
movieRouter.post('/', async (req, res) => {
  const { title, description, releaseDate, actorIds } = req.body.data || {};

  if (!title) {
    return res.status(400).json({ message: 'title is required' });
  }

  const movie = await prisma.movie.create({
    data: {
      title,
      description,
      releaseDate: releaseDate ? new Date(releaseDate) : null,
      actors: Array.isArray(actorIds)
        ? {
            connect: actorIds
              .map((id: unknown) => Number(id))
              .filter((id: number) => !Number.isNaN(id))
              .map((id: number) => ({ id })),
          }
        : undefined,
    },
    include: { actors: true },
  });

  return res.status(201).json(movie);
});

// GET all
movieRouter.get('/', async (_req, res) => {
  const movies = await prisma.movie.findMany({ include: { actors: true } });
  return res.json(movies);
});

// GET by id
movieRouter.get('/:id', async (req, res) => {
  const movieId = Number(req.params.id);
  if (Number.isNaN(movieId)) {
    return res.status(400).json({ message: 'Invalid movie ID' });
  }

  const movie = await prisma.movie.findUnique({
    where: { id: movieId },
    include: { actors: true },
  });

  if (!movie) {
    return res.status(404).json({ message: 'Movie not found' });
  }

  return res.json(movie);
});

// DELETE
movieRouter.delete('/:id', async (req, res) => {
  const movieId = Number(req.params.id);
  if (Number.isNaN(movieId)) {
    return res.status(400).json({ message: 'Invalid movie ID' });
  }

  const movie = await prisma.movie.findUnique({ where: { id: movieId } });
  if (!movie) {
    return res.status(404).json({ message: 'Movie not found' });
  }

  await prisma.movie.delete({ where: { id: movieId } });
  return res.json({ message: 'Movie deleted' });
});

// PUT
movieRouter.put('/:id', async (req, res) => {
  const movieId = Number(req.params.id);
  if (Number.isNaN(movieId)) {
    return res.status(400).json({ message: 'Invalid movie ID' });
  }

  const movie = await prisma.movie.findUnique({ where: { id: movieId } });
  if (!movie) {
    return res.status(404).json({ message: 'Movie not found' });
  }

  const { title, description, releaseDate, actorIds } = req.body.data || {};

  const updatedMovie = await prisma.movie.update({
    where: { id: movieId },
    data: {
      title,
      description,
      releaseDate: releaseDate ? new Date(releaseDate) : undefined,
      actors: Array.isArray(actorIds)
        ? {
            set: actorIds
              .map((id: unknown) => Number(id))
              .filter((id: number) => !Number.isNaN(id))
              .map((id: number) => ({ id })),
          }
        : undefined,
    },
    include: { actors: true },
  });

  return res.json(updatedMovie);
});
