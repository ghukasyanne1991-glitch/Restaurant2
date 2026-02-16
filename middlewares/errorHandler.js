export default function errorHandler(err, req, res, next) {
    if (err.name === 'SequelizeValidationError') {
        const details = err.errors.map(e => ({ field: e.path, message: e.message }));
        return res.status(400).json({ success: false, error: 'Validation Error', details });
    }
    if (err.name === 'SequelizeUniqueConstraintError') {
        return res.status(409).json({ success: false, error: 'Duplicate entry' });
    }
    if (err.name === 'SequelizeDatabaseError') {
        return res.status(500).json({ success: false, error: 'Database error', message: err.message });
    }
    return res.status(err.statusCode || 500).json({ success: false, error: 'Internal server error', message: err.message });
}
