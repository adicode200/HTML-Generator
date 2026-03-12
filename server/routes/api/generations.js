import express from 'express'

const router = express.Router();

import {
  createGeneration,
  getGenerations,
  starGeneration,
  updateGeneration
} from '../../controllers/generationController.js';

router.route('/').get(getGenerations).post(createGeneration);

router.route('/:id/star').put(starGeneration);

router.route('/:id').put(updateGeneration);


export default router;