import mongoose from 'mongoose';

const ArticleSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    articleContent: { type: String, required: true },
    metaDesc: { type: String, required: true },
    batchId: { type: String, required: true },
    image: {
        publicId: { type: String },
        url: { type: String }
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 7776000
    }
}, { timestamps: true });

export const Article = mongoose.models.Article || mongoose.model('Article', ArticleSchema);