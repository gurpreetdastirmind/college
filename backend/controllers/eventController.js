import { Event } from '../models/index.js';
import fs from 'fs';
import path from 'path';

// GET /api/events
export const getEvents = async (req, res) => {
  try {
    const events = await Event.findAll({
      order: [['event_date', 'ASC']],
    });
    res.json({ events });
  } catch (err) {
    console.error('getEvents error:', err);
    res.status(500).json({ message: err.message });
  }
};

// POST /api/events
export const createEvent = async (req, res) => {
  try {
    const { title, description, event_date, venue } = req.body;
    let image_url = null;

    if (req.file) {
      image_url = `/uploads/images/${req.file.filename}`;
    }

    const event = await Event.create({
      title,
      description,
      event_date,
      venue,
      image_url,
    });

    res.status(201).json({ event });
  } catch (err) {
    console.error('createEvent error:', err);
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/events/:id
export const updateEvent = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const { title, description, event_date, venue } = req.body;
    let image_url = event.image_url;

    if (req.file) {
      if (event.image_url) {
        const oldPath = path.join(process.cwd(), event.image_url);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      image_url = `/uploads/images/${req.file.filename}`;
    }

    await event.update({
      title: title || event.title,
      description: description !== undefined ? description : event.description,
      event_date: event_date || event.event_date,
      venue: venue !== undefined ? venue : event.venue,
      image_url,
    });

    res.json({ event });
  } catch (err) {
    console.error('updateEvent error:', err);
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/events/:id
export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    if (event.image_url) {
      const imgPath = path.join(process.cwd(), event.image_url);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }

    await event.destroy();
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error('deleteEvent error:', err);
    res.status(500).json({ message: err.message });
  }
};