import PostModel from '../models/post.js';

const normalizeTags = (tags) => {
    if (typeof tags === 'string') {
        tags = tags.split(','); // Разделяем строку по запятым
    }
    if (!Array.isArray(tags)) {
        return [];
    }
    return [...new Set(tags.map((tag) => tag.trim()).filter(Boolean))];
};

export const getLastTags = async (req, res) => {
    try {
        const posts = await PostModel.find().limit(5).exec();

        const tags = posts
            .map((obj) => obj.tags)
            .flat()
            .slice(0, 5);

        res.json(tags);
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: 'Post getting error: ' + err.message,
        });
    }
};

export const getAll = async (req, res) => {
    try {
        const posts = await PostModel.find().populate('user').exec();
        res.json(posts);
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: 'Post getting error: ' + err.message,
        });
    }
};

export const getOne = async (req, res) => {
    try {
        const postId = req.params.id;

        const doc = await PostModel.findOneAndUpdate(
            { _id: postId },
            { $inc: { viewsCount: 1 } },
            { new: true }
        ).populate('user');

        if (!doc) {
            return res.status(404).json({
                message: 'Post not found',
            });
        }
        res.json(doc);
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: 'Post getting error: ' + err.message,
        });
    }
};

export const remove = async (req, res) => {
    try {
        const postId = req.params.id;

        const doc = await PostModel.findOneAndDelete({
            _id: postId,
            user: req.userId,
        });

        if (!doc) {
            return res.status(404).json({
                message: 'Post not found',
            });
        }
        res.json({ success: true });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: 'Post deleting error: ' + err.message,
        });
    }
};

export const update = async (req, res) => {
    try {
        const uniqueTags = normalizeTags(req.body.tags);

        await PostModel.updateOne(
            { _id: req.params.id, user: req.userId },
            {
                title: req.body.title,
                text: req.body.text,
                imageUrl: req.body.imageUrl,
                tags: uniqueTags,
            }
        );
        res.json({ success: true });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: 'Post updating error: ' + err.message,
        });
    }
};

export const create = async (req, res) => {
    try {
        const uniqueTags = normalizeTags(req.body.tags);

        const doc = new PostModel({
            title: req.body.title,
            text: req.body.text,
            imageUrl: req.body.imageUrl,
            tags: uniqueTags,
            user: req.userId,
        });

        const post = await doc.save();
        res.json(post);
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: 'Post creation error: ' + err.message,
        });
    }
};
