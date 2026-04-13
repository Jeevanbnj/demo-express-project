const logger =  (req, res , next) => {
    console.log(`${req.meth0d} ${req.url}`);
    next();
};

module.exports =logger;

