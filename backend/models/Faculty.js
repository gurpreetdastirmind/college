import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Faculty = sequelize.define('Faculty', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { 
    type: DataTypes.STRING(100), 
    allowNull: false,
    validate: { notEmpty: true }
  },
  designation: { type: DataTypes.STRING(100), allowNull: true, defaultValue: '' },
  dept: { type: DataTypes.STRING(100), allowNull: true, defaultValue: '' },
  qualification: { type: DataTypes.STRING(200), allowNull: true, defaultValue: '' },
  exp: { type: DataTypes.STRING(50), allowNull: true, defaultValue: '' },
  email: { 
    type: DataTypes.STRING(100), 
    allowNull: true, 
    defaultValue: '',
    validate: { isEmail: false } // disable email format check if blank allowed
  },
  photo: { type: DataTypes.STRING(255), allowNull: true },
});

export default Faculty;