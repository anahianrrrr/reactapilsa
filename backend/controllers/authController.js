const User = require('../models/User');
const bcrypt = require('bcryptjs');

// === REGISTRO ===
exports.register = async (req, res) => {
    try {
        
        const { username, email, password, role } = req.body;

        // Validacion
        if (!username || !email || !password) {
            return res.status(400).json({ message: 'Faltan datos obligatorios' });
        }

        // verificacion si no hay duplicados
        const existingUser = await User.findOne({ $or: [{ email }, { username }] });
        if (existingUser) {
            return res.status(400).json({ message: 'El correo o usuario ya existen' });
        }

        // hasshea
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // registro
        const newUser = new User({ 
            username, 
            email,
            password: hashedPassword,
            role: role || 'user', // Si no envían rol, es user por defecto
            profilePic: "" 
        });
        
        await newUser.save();
        
        console.log("✅ Usuario registrado:", username);
        res.status(201).json({ 
            message: 'Usuario registrado con éxito', 
            user: {
                id: newUser._id,
                username: newUser.username,
                role: newUser.role
            }
        });
    } catch (error) {
        console.error("❌ Error en registro:", error);
        res.status(500).json({ message: 'Error al registrar usuario', error: error.message });
    }
};

// === LOGIN ===
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Buscamos por EMAIL (porque es único y seguro)
        const user = await User.findOne({ email });
        
        // 2. Verificamos usuario y contraseña
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ message: 'Credenciales inválidas' });
        }

        console.log("🔑 Login exitoso:", user.username);

        // conectado react
        res.json({ 
            message: 'Login exitoso', 
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role,
                profilePic: user.profilePic || ""
            }
        });
    } catch (error) {
        console.error("❌ Error en login:", error);
        res.status(500).json({ error: error.message });
    }
};

// === ACTUALIZAR PERFIL ===
exports.updateProfile = async (req, res) => {
    try {
        const { id } = req.params;
        const { username, profilePic } = req.body;

        const updatedUser = await User.findByIdAndUpdate(
            id, 
            { username, profilePic }, 
            { new: true }
        );

        if (!updatedUser) {
            return res.status(404).json({ message: "Usuario no encontrado" });
        }

        res.json({
            message: "Perfil actualizado correctamente",
            user: {
                id: updatedUser._id,
                username: updatedUser.username,
                email: updatedUser.email,
                role: updatedUser.role,
                profilePic: updatedUser.profilePic
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar perfil" });
    }
};