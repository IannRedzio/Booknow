const sequelize = require('../config/database');
const User = require('./User');
const Service = require('./Service');
const BusinessHour = require('./BusinessHour');
const Booking = require('./Booking');

// ===== RELACIONES =====

// User -> Services (1:N)
User.hasMany(Service, {
  foreignKey: 'user_id',
  as: 'services',
  onDelete: 'CASCADE'
});
Service.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'user'
});

// User -> BusinessHours (1:N)
User.hasMany(BusinessHour, {
  foreignKey: 'user_id',
  as: 'businessHours',
  onDelete: 'CASCADE'
});
BusinessHour.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'user'
});

// User -> Bookings (1:N)
User.hasMany(Booking, {
  foreignKey: 'user_id',
  as: 'bookings',
  onDelete: 'CASCADE'
});
Booking.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'user'
});

// Service -> Bookings (1:N)
Service.hasMany(Booking, {
  foreignKey: 'service_id',
  as: 'bookings',
  onDelete: 'RESTRICT'
});
Booking.belongsTo(Service, {
  foreignKey: 'service_id',
  as: 'service'
});

// ===== SINCRONIZACIÓN =====
const syncDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connection established');
    
    await sequelize.sync({ alter: process.env.NODE_ENV === 'development' });
    console.log('Models synchronized');
  } catch (error) {
    console.error('Database sync error:', error);
    process.exit(1);
  }
};

module.exports = {
  sequelize,
  User,
  Service,
  BusinessHour,
  Booking,
  syncDatabase
};
