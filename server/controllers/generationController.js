import Generation from '../models/Generation.js';
import { groqAICall } from '../config/groq.js';

export const createGeneration = async (req, res) => {
  const { prompt, sessionId } = req.body;
  if (!prompt || !sessionId) {
    return res.status(400).json({ error: 'Prompt and sessionId are required' });
  }

  try {
    const content = await groqAICall(prompt);
    
    const aiJson = JSON.parse(content);
    
    const newGeneration = new Generation({
      name: aiJson.componentName,
      prompt,
      generatedCode: aiJson.code,
      sessionId: sessionId,
    });

    const savedGeneration = await newGeneration.save();
    res.status(201).json(savedGeneration);
  } catch (error) {
    console.error('Error in createGeneration:', error.message);
    res.status(500).json({ error: 'Failed to generate component' });
  }
};


export const getGenerations = async (req, res) => {
  try {
    const generations = await Generation.find().sort({ createdAt: -1 });
    res.json(generations);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};


export const starGeneration = async (req, res) => {
  try {
    const generation = await Generation.findByIdAndUpdate(
      req.params.id,
      { $inc: { stars: 1 } },
      { new: true }
    );
    if (!generation) return res.status(404).json({ error: 'Generation not found' });
    res.json(generation);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};


export const updateGeneration = async (req, res) => {
  const { generatedCode, sessionId } = req.body;
  
  try {
    const generation = await Generation.findById(req.params.id);

    if (!generation) {
      return res.status(404).json({ error: 'Generation not found' });
    }


    if (generation.sessionId !== sessionId) {
      return res.status(403).json({ error: 'Forbidden: You are not the creator' });
    }

    generation.generatedCode = generatedCode;
    const updatedGeneration = await generation.save();
    res.json(updatedGeneration);

  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};