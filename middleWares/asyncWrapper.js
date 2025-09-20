module.exports = (asyncFn) => {
    return (req, res, next) => {
        try {
            const result = asyncFn(req, res, next);
            if (result && typeof result.catch === "function") {
                result.catch(next);
            }
        } catch (err) {
            next(err);
        }
    };
};
