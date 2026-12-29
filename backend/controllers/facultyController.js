import { Faculty } from '../models/index.js';

export const getFaculty = async (req, res) => {
  const faculty = await Faculty.findAll({ order: [['id', 'ASC']] });
  res.json({ faculty });
};

export const createFaculty = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.photo = `/uploads/images/${req.file.filename}`;

    // Sanitize optional fields
    const optionalFields = ['designation', 'dept', 'qualification', 'exp', 'email'];
    optionalFields.forEach((field) => {
      if (data[field] === undefined || data[field] === '') {
        data[field] = null;
      }
    });

    // Remove any accidental 'qual' field
    delete data.qual;

    if (!data.name || !data.name.trim()) {
      return res.status(400).json({ success: false, message: 'Name is required' });
    }

    const faculty = await Faculty.create(data);
    res.status(201).json({ success: true, faculty });
  } catch (err) {
    console.error('createFaculty error:', err);
    res.status(400).json({ success: false, message: err.message || 'Validation error' });
  }
};

export const updateFaculty = async (req, res) => {
  try {
    const f = await Faculty.findByPk(req.params.id);
    if (!f) return res.status(404).json({ success: false, message: 'Not found' });

    const data = { ...req.body };
    if (req.file) data.photo = `/uploads/images/${req.file.filename}`;

    const optionalFields = ['designation', 'dept', 'qualification', 'exp', 'email'];
    optionalFields.forEach((field) => {
      if (data[field] === undefined || data[field] === '') {
        data[field] = null;
      }
    });
    delete data.qual;

    await f.update(data);
    res.json({ success: true, faculty: f });
  } catch (err) {
    console.error('updateFaculty error:', err);
    res.status(400).json({ success: false, message: err.message || 'Validation error' });
  }
};

export const deleteFaculty = async (req, res) => {
  const f = await Faculty.findByPk(req.params.id);
  if (!f) return res.status(404).json({ message: 'Not found' });
  await f.destroy();
  res.json({ message: 'Deleted' });
};