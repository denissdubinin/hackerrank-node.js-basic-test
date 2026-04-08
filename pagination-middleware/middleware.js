const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 3;

module.exports = (req, res, next) => {
    const page = Number(req.query.page) || DEFAULT_PAGE;
    const limit = Number(req.query.limit) || DEFAULT_LIMIT;
    const skip = Number(req.query.skip) || ((page - 1) * limit);
    const searchTerm = req.query.q || '';

    req.context = req.context || {};
    req.context.page = page;
    req.context.limit = limit;
    req.context.skip = skip;
    req.context.searchTerm = searchTerm;
    req.context.search = [];

    next();
};
