import { Fee } from '../models/index.js';

export const getFees = async (req, res) => {
  const fees = await Fee.findAll({ order: [['id', 'ASC']] });
  res.json({ fees });
};

export const createFee = async (req, res) => {
  const fee = await Fee.create(req.body);
  res.status(201).json({ fee });
};

export const updateFee = async (req, res) => {
  const fee = await Fee.findByPk(req.params.id);
  if (!fee) return res.status(404).json({ message: 'Not found' });
  await fee.update(req.body);
  res.json({ fee });
};

export const deleteFee = async (req, res) => {
  const fee = await Fee.findByPk(req.params.id);
  if (!fee) return res.status(404).json({ message: 'Not found' });
  await fee.destroy();
  res.json({ message: 'Deleted' });
};