exports.list = function(req, res) {
    const users = ['Alice', 'Bob', 'Charlie'];
    res.render('users', { users });
};