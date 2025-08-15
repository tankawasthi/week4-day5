module.exports = (req, res, next) => {
    const isAdmin = false; 

    if (!isAdmin) {
        return next(new Error('Unauthorized: Admin access required'));
    }
    next();
}