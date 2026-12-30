import { Placement } from '../models/index.js';
import fs from 'fs';
import path from 'path';

export const getPlacements = async (req, res) => {
  const placements = await Placement.findAll({ order: [['id', 'DESC']] });
  res.json({ placements });
};

export const createPlacement = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.photo = `/uploads/images/${req.file.filename}`;
    const p = await Placement.create(data);
    res.status(201).json({ placement: p });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const updatePlacement = async (req, res) => {
  try {
    const p = await Placement.findByPk(req.params.id);
    if (!p) return res.status(404).json({ message: 'Not found' });
    const data = { ...req.body };
    if (req.file) {
      if (p.photo) {
        const oldPath = path.join(process.cwd(), p.photo);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      data.photo = `/uploads/images/${req.file.filename}`;
    }
    await p.update(data);
    res.json({ placement: p });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deletePlacement = async (req, res) => {
  const p = await Placement.findByPk(req.params.id);
  if (!p) return res.status(404).json({ message: 'Not found' });
  if (p.photo) {
    const imgPath = path.join(process.cwd(), p.photo);
    if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
  }
  await p.destroy();
  res.json({ message: 'Deleted' });
};