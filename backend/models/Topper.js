import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Topper = sequelize.define('Topper', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(150), allowNull: false },
  position: { type: DataTypes.STRING(100) }, // e.g. "1st Position (Gold Medal)", "4th Semester 1st Position 88%"
  course: { type: DataTypes.STRING(100) },   // e.g. "BCA", "MFDM", "MBACIT"
  semester: { type: DataTypes.STRING(100) }, // e.g. "Sem.", "4th Semester"
  exam_date: { type: DataTypes.STRING(50) }, // e.g. "May 2025", "Dec 2024"
  photo: { type: DataTypes.STRING(255) },    // path to uploaded image
  category: { type: DataTypes.STRING(100), defaultValue: 'Toppers' },
  display_order: { type: DataTypes.INTEGER, defaultValue: 0 },
});

export default Topper;