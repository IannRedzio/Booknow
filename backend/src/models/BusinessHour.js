const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const BusinessHour = sequelize.define('BusinessHour', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  user_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  day_of_week: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 0,
      max: 6
    },
    comment: '0=Domingo, 1=Lunes, ..., 6=Sábado'
  },
  start_time: {
    type: DataTypes.TIME,
    allowNull: true,
    comment: 'Formato: HH:MM:SS'
  },
  end_time: {
    type: DataTypes.TIME,
    allowNull: true,
    comment: 'Formato: HH:MM:SS'
  },
  is_active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'business_hours',
  timestamps: true,
  underscored: true,
  indexes: [
    {
      unique: true,
      fields: ['user_id', 'day_of_week']
    }
  ],
  validate: {
    timeRangeValid() {
      if (this.is_active && this.start_time && this.end_time) {
        if (this.start_time >= this.end_time) {
          throw new Error('El horario de fin debe ser mayor al de inicio');
        }
      }
    }
  }
});

module.exports = BusinessHour;
