import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Fee = sequelize.define('Fee', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  programme: { type: DataTypes.STRING(150), allowNull: false },
  category: { type: DataTypes.STRING(50), allowNull: false }, // Undergraduate / Postgraduate / Diploma
  instalment1: { type: DataTypes.INTEGER, allowNull: false },
  instalment2: { type: DataTypes.INTEGER, allowNull: false },
  instalment3: { type: DataTypes.INTEGER, allowNull: false },
  total: { type: DataTypes.INTEGER, allowNull: false },
  note: { type: DataTypes.STRING(255) },
});

export default Fee;