import { Topper } from '../models/index.js';

export const getToppers = async (req, res) => {
  const toppers = await Topper.findAll({ order: [['display_order', 'ASC'], ['id', 'DESC']] });
  res.json({ toppers });
};

export const createTopper = async (req, res) => {
  const data = { ...req.body };
  if (req.file) data.photo = `/uploads/images/${req.file.filename}`;
  const topper = await Topper.create(data);
  res.status(201).json({ topper });
};

export const updateTopper = async (req, res) => {
  try {
    const t = await Topper.findByPk(req.params.id);
    if (!t) return res.status(404).json({ message: 'Not found' });

    const data = { ...req.body };

    // ✅ If no new file uploaded, remove photo from body so existing photo is kept
    if (req.file) {
      data.photo = `/uploads/images/${req.file.filename}`;
    } else {
      delete data.photo;
    }

    await t.update(data);
    res.json({ topper: t });
  } catch (err) {
    console.error('updateTopper error:', err);
    res.status(400).json({ message: err.message || 'Validation error' });
  }
};

export const deleteTopper = async (req, res) => {
  const t = await Topper.findByPk(req.params.id);
  if (!t) return res.status(404).json({ message: 'Not found' });
  await t.destroy();
  res.json({ message: 'Deleted' });
};