var recipes = require('../recipes.json');
var router = require('express').Router();

router.get('/', (req, res) => {
    const { context } = req;
    const { page, limit, skip, searchTerm } = context || {};

    let results = [];

    if (searchTerm) {
        results = recipes.filter(({ name }) => name.match(searchTerm));
    } else {
        results = recipes;
    }

    results = results.slice(skip, (skip + limit))
    res.json({
        page,
        limit,
        skip,
        search: searchTerm,
        data: results
    });
});

module.exports = router;
