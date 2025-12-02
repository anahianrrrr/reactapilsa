

const checkAdmin = (req, res, next) => {

    const userRole = req.headers['user-role'];

    if (userRole === 'admin') {
        
        next();
    } else {
       
        return res.status(403).json({ message: 'Acceso denegado: Se requieren permisos de administrador.' });
    }
};

module.exports = checkAdmin;