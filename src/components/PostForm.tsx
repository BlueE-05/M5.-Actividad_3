import { useState, useEffect, type FormEvent } from "react";
import { usePosts } from "../hooks/usePosts";
import type { Post, PostInput } from "../lib/api";

type PostFormProps = {
    onClose: () => void;
    isCreate: boolean;
    postData?: Post;
};

export default function PostForm({ onClose, isCreate, postData }: PostFormProps) {
    const { createNewPost, editPost } = usePosts("");

    const [title, setTitle] = useState("");
    const [comment, setComment] = useState("");

    useEffect(() => {
        if (postData) {
            setTitle(postData.title);
            setComment(postData.body);
        }
    }, [postData]);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const newPost: PostInput = {
            userId: postData?.userId ?? 1,
            title,
            body: comment,
        };

        try {
            if (isCreate) {
                await createNewPost(newPost);
            } else if (postData) {
                await editPost(postData.id, newPost);
            }

            setTitle("");
            setComment("");
            onClose();
        } catch (err) {
            console.error(err);
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-lg rounded-lg bg-white shadow-xl border border-gray-200 p-6 space-y-6"
            >
                {/* Header */}
                <div className="border-b border-gray-200 pb-4">
                    <h2 className="text-lg font-semibold text-gray-900">
                        {isCreate ? "Create" : "Edit"} Post
                    </h2>
                    <p className="text-sm text-gray-500">
                        {isCreate ? "Write a new post." : "Update your post."}
                    </p>
                </div>

                {/* Title */}
                <div>
                    <label className="block text-sm font-medium text-gray-900">
                        Title
                    </label>

                    <input
                        type="text"
                        placeholder="Post title..."
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    />
                </div>

                {/* Comment */}
                <div>
                    <label className="block text-sm font-medium text-gray-900">
                        Comment
                    </label>

                    <textarea
                        rows={4}
                        placeholder="Write your post..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        required
                        className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    />
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-4 pt-4 border-t border-gray-200">
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-sm font-semibold text-gray-700 hover:text-gray-900"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-indigo-500"
                    >
                        {isCreate ? "Create Post" : "Save Changes"}
                    </button>
                </div>
            </form>
        </div>
    );
}