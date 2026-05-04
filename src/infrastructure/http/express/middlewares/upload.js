// src/infrastructure/http/express/middlewares/upload.js
const multer = require('multer');
const path   = require('path');

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename:    (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});

const fileFilter = (req, file, cb) => {
    const allowedTypes = ['.csv', '.txt', '.xlsx'];
    const extname = path.extname(file.originalname).toLowerCase();
    if (allowedTypes.includes(extname)) {
        cb(null, true);
    } else {
        cb(new Error(`Tipo de archivo no permitido: ${extname}`), false);
    }
};

const upload = multer({
    storage,
    limits:     { fileSize: 1024 * 1024 * 1024 },
    fileFilter
});

module.exports = upload;
