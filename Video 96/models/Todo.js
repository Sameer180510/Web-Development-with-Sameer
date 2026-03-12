import mongoose from "mongoose";

const TodoSchema = new mongoose.Schema({
    title: { type: String, required: true, default: "Sam D2" },
    desc: String,
    isDone: Boolean,
    days: Number,
    date: { type: Date, dafault: Date.now}
});


export const Todo = mongoose.model('Todo', TodoSchema);