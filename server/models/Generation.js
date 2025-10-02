import mongoose from 'mongoose';

const GenerationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
    sessionId: {
    type: String,
    required: true,
  },
  prompt: {
    type: String,
    required: true,
  },
  generatedCode: {
    type: String,
    required: true,
  },
  stars: {
    type: Number,
    default: 0,
  }
},{timestamps:true});

export default mongoose.model('Generation', GenerationSchema);