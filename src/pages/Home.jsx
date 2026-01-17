import React, { useEffect, useState } from 'react';
import {
    addPost,
    getPosts,
    deletePostById,
    updatePostById
} from '../services/AllApi';

const Home = () => {
    const [posts, setPosts] = useState([]);
    const [isEditMode, setIsEditMode] = useState(false);
    const [editId, setEditId] = useState(null);

    const [inputs, setInputs] = useState({
        postId: "", 
        name: "",
        email: "",
        quote: "",
    });

    useEffect(() => {
        getAllPosts();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setInputs({ ...inputs, [name]: value });
    };

    const getAllPosts = async () => {
        try {
            const response = await getPosts();
            if (response.status === 200) {
                setPosts(response.data);
            } else {
                console.log("Error fetching posts");
            }
        } catch (error) {
            console.error("API Error:", error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
   
        if(!inputs.name || !inputs.quote) {
            alert("Please fill in Name and Quote");
            return;
        }

        if (isEditMode) {
            const response = await updatePostById(editId, inputs);
            if (response.status === 200) {
                alert("Post updated successfully");
                getAllPosts();
                resetForm();
            } else {
                alert("Update failed");
            }
        } else {
            const response = await addPost(inputs);
            if (response.status === 200 || response.status === 201) {
                alert("Post added successfully");
                getAllPosts();
                resetForm();
            } else {
                alert("Failed to add post");
            }
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this post?")) {
            const response = await deletePostById(id);
            if (response.status === 200) {
                getAllPosts();
            } else {
                alert("Delete failed");
            }
        }
    };

    const handleEditClick = (post) => {
        setIsEditMode(true);
        setEditId(post._id); 
        setInputs({
            postId: post.postId, 
            name: post.name,
            email: post.email,
            quote: post.quote,
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const resetForm = () => {
        setIsEditMode(false);
        setEditId(null);
        setInputs({
            postId: "",
            name: "",
            email: "",
            quote: ""
        });
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className='container mx-auto'>
                
                <header className="text-center mb-10">
                    <h1 className="text-4xl font-bold text-gray-800">Social Media Platform</h1>
                    <p className="text-gray-500 mt-2">Share your thoughts with the world</p>
                </header>

                <div className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow-md mb-12">
                    <h2 className="text-2xl font-semibold mb-4 text-center">
                        {isEditMode ? "Edit Post" : "Create New Post"}
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        
                     
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Post ID</label>
                            <input
                                type="text"
                                name="postId"
                                value={inputs.postId}
                                onChange={handleChange}
                                className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                placeholder="e.g. PID-001"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">Name</label>
                            <input
                                type="text"
                                name="name"
                                value={inputs.name}
                                onChange={handleChange}
                                className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                placeholder="John Doe"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Email</label>
                            <input
                                type="email"
                                name="email"
                                value={inputs.email}
                                onChange={handleChange}
                                className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                placeholder="john@example.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Quote / Content</label>
                            <textarea
                                name="quote"
                                value={inputs.quote}
                                onChange={handleChange}
                                rows="3"
                                className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                placeholder="What's on your mind?"
                            ></textarea>
                        </div>
                        
                        <div className="flex gap-2">
                            <button 
                                type="submit" 
                                className={`w-full text-white font-medium py-2 px-4 rounded-md transition ${isEditMode ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-blue-600 hover:bg-blue-700'}`}
                            >
                                {isEditMode ? "Update Post" : "Publish Post"}
                            </button>
                            
                            {isEditMode && (
                                <button 
                                    type="button" 
                                    onClick={resetForm}
                                    className="w-full bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-md transition"
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                <div className='flex flex-wrap justify-center gap-6'>
                    {posts.length > 0 ? (
                        posts.map((post) => (
                            <div key={post._id} className="bg-white border border-gray-200 rounded-lg shadow-md overflow-hidden w-full max-w-sm">
            
                                <img 
                                    className="rounded-t-lg w-full h-48 object-cover" 
                                    src="https://media.istockphoto.com/id/814423752/photo/eye-of-model-with-colorful-art-make-up-close-up.jpg?s=612x612&w=0&k=20&c=l15OdMWjgCKycMMShP8UK94ELVlEGvt7GmB_esHWPYE=" 
                                    alt="Blog cover" 
                                />
                                <div className="p-6">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                                            {post.name}
                                        </span>
                                        {post.email && <span className="text-xs text-gray-400">{post.email}</span>}
                                    </div>

                                
                                    <div className="text-[10px] text-gray-400 font-mono mb-3">
                                        PID: {post.postId || "N/A"}
                                    </div>
                                    
                                    <h5 className="mb-4 text-xl font-bold text-gray-900">
                                        "{post.quote}"
                                    </h5>
                                    
                                    <div className="flex gap-2 mt-4">
                                        <button 
                                            onClick={() => handleEditClick(post)}
                                            className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-600 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300"
                                        >
                                            Edit
                                        </button>
                                        <button 
                                            onClick={() => handleDelete(post._id)}
                                            className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-red-600 rounded-lg hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-red-300"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-500 text-xl">No posts available. Be the first to post!</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Home;