const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Booking = sequelize.define('Booking', {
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
  service_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'services',
      key: 'id'
    }
  },
  client_name: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      len: {
        args: [3, 255],
        msg: 'El nombre debe tener entre 3 y 255 caracteres'
      }
    }
  },
  client_email: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      isEmail: {
        msg: 'Debe ser un email válido'
      }
    }
  },
  client_phone: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  booking_date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    comment: 'Formato: YYYY-MM-DD'
  },
  start_time: {
    type: DataTypes.TIME,
    allowNull: false,
    comment: 'Formato: HH:MM:SS'
  },
  end_time: {
    type: DataTypes.TIME,
    allowNull: false,
    comment: 'Calculado automáticamente: start_time + service.duration'
  },
  status: {
    type: DataTypes.ENUM('pending', 'confirmed', 'completed', 'cancelled', 'no_show'),
    defaultValue: 'pending',
    allowNull: false
  },
  source: {
    type: DataTypes.ENUM('web', 'manual', 'whatsapp'),
    defaultValue: 'web',
    allowNull: false
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'bookings',
  timestamps: true,
  underscored: true,
  validate: {
    timeRangeValid() {
      if (this.start_time >= this.end_time) {
        throw new Error('La hora de fin debe ser mayor a la de inicio');
      }
    }
  }
});

module.exports = Booking;
