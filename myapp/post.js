exports.list = function(req, res) {
    const posts = ['Post 1', 'Post 2', 'Post 3'];
    res.render('posts', { posts });
};