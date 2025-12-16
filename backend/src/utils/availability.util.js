const { Op } = require('sequelize');
const { Service, BusinessHour, Booking } = require('../models');
const { parseISO, format, addMinutes, parse, isBefore, startOfDay, isToday } = require('date-fns');

/**
 * Calcula los slots disponibles para una fecha y servicio
 */
async function calculateAvailableSlots(date, serviceId, userId) {
  // PASO 1: Validaciones
  const bookingDate = parseISO(date);
  if (isNaN(bookingDate.getTime())) {
    throw new Error('Formato de fecha inválido');
  }
  
  const today = startOfDay(new Date());
  if (isBefore(bookingDate, today)) {
    throw new Error('No se pueden reservar turnos en fechas pasadas');
  }
  
  // PASO 2: Obtener servicio
  const service = await Service.findOne({
    where: {
      id: serviceId,
      user_id: userId,
      active: true
    }
  });
  
  if (!service) {
    throw new Error('Servicio no encontrado o inactivo');
  }
  
  // PASO 3: Obtener configuración de horarios
  const dayOfWeek = bookingDate.getDay();
  
  const businessHour = await BusinessHour.findOne({
    where: {
      user_id: userId,
      day_of_week: dayOfWeek,
      is_active: true
    }
  });
  
  if (!businessHour) {
    return [];
  }
  
  // PASO 4: Generar todos los slots posibles
  const allSlots = generateTimeSlots(
    businessHour.start_time,
    businessHour.end_time,
    service.duration,
    30 // intervalo entre slots
  );
  
  // PASO 5: Obtener turnos ya reservados
  const existingBookings = await Booking.findAll({
    where: {
      user_id: userId,
      booking_date: date,
      status: {
        [Op.in]: ['pending', 'confirmed']
      }
    }
  });
  
  // PASO 6: Filtrar slots disponibles
  let availableSlots = allSlots.filter(slot => {
    return isSlotAvailable(slot, service.duration, existingBookings);
  });

  // PASO 7: Si es hoy, filtrar slots pasados
  if (isToday(bookingDate)) {
    const now = new Date();
    const currentTime = format(now, 'HH:mm');
    availableSlots = availableSlots.filter(slot => slot > currentTime);
  }
  
  return availableSlots;
}

/**
 * Genera array de horarios posibles
 */
function generateTimeSlots(startTime, endTime, serviceDuration, interval) {
  const slots = [];
  
  const start = parse(startTime, 'HH:mm:ss', new Date());
  const end = parse(endTime, 'HH:mm:ss', new Date());
  
  let currentSlot = start;
  
  while (true) {
    const slotEnd = addMinutes(currentSlot, serviceDuration);
    
    if (slotEnd > end) {
      break;
    }
    
    slots.push(format(currentSlot, 'HH:mm'));
    currentSlot = addMinutes(currentSlot, interval);
  }
  
  return slots;
}

/**
 * Verifica si un slot está disponible
 */
function isSlotAvailable(slot, serviceDuration, existingBookings) {
  const slotStart = parse(slot, 'HH:mm', new Date());
  const slotEnd = addMinutes(slotStart, serviceDuration);
  
  for (const booking of existingBookings) {
    const bookingStart = parse(booking.start_time, 'HH:mm:ss', new Date());
    const bookingEnd = parse(booking.end_time, 'HH:mm:ss', new Date());
    
    const hasOverlap = (
      (slotStart >= bookingStart && slotStart < bookingEnd) ||
      (slotEnd > bookingStart && slotEnd <= bookingEnd) ||
      (slotStart <= bookingStart && slotEnd >= bookingEnd)
    );
    
    if (hasOverlap) {
      return false;
    }
  }
  
  return true;
}

/**
 * Calcula el end_time basado en start_time y duración del servicio
 */
function calculateEndTime(startTime, durationMinutes) {
  const start = parse(startTime, 'HH:mm', new Date());
  const end = addMinutes(start, durationMinutes);
  return format(end, 'HH:mm:ss');
}

module.exports = {
  calculateAvailableSlots,
  generateTimeSlots,
  isSlotAvailable,
  calculateEndTime
};
