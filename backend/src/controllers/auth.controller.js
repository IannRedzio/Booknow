const jwt = require('jsonwebtoken');
const { User, BusinessHour } = require('../models');

/**
 * Registrar nuevo usuario/negocio
 * POST /api/auth/register
 */
async function register(req, res, next) {
  try {
    const { email, password, business_name } = req.body;

    // Verificar si el email ya existe
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: 'El email ya está registrado'
      });
    }

    // Crear usuario
    const user = await User.create({
      email,
      password,
      business_name
    });

    // Crear horarios por defecto (Lunes a Viernes 09:00-18:00)
    const defaultHours = [];
    for (let day = 0; day <= 6; day++) {
      defaultHours.push({
        user_id: user.id,
        day_of_week: day,
        start_time: day >= 1 && day <= 5 ? '09:00:00' : null,
        end_time: day >= 1 && day <= 5 ? '18:00:00' : null,
        is_active: day >= 1 && day <= 5 // Activo solo Lun-Vie
      });
    }
    await BusinessHour.bulkCreate(defaultHours);

    // Generar token
    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.status(201).json({
      success: true,
      message: 'Usuario registrado exitosamente',
      data: {
        user: user.toJSON(),
        token
      }
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Login
 * POST /api/auth/login
 */
async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    // Buscar usuario
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Credenciales inválidas'
      });
    }

    // Validar password
    const isValid = await user.validatePassword(password);
    if (!isValid) {
      return res.status(401).json({
        success: false,
        error: 'Credenciales inválidas'
      });
    }

    // Generar token
    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.json({
      success: true,
      data: {
        user: user.toJSON(),
        token
      }
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Obtener usuario actual
 * GET /api/auth/me
 */
async function me(req, res, next) {
  try {
    res.json({
      success: true,
      data: req.user.toJSON()
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  register,
  login,
  me
};
