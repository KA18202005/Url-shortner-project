import React from 'react'

const Contact = () => {
    return (
        <div>
            <h2 className="text-3xl font-bold text-center text-purple-700 pt-6 mb-6">Contact Us</h2>
            <form className="max-w-2xl mx-auto bg-purple-100 shadow-md rounded-lg p-8 space-y-6">
                <div>
                    <label className="block text-gray-700 font-semibold mb-2" htmlFor="name">
                        Name
                    </label>
                    <input
                        type="text"
                        id="name"
                        className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-400"
                        placeholder="Your Name"
                        required
                    />
                </div>
                <div>
                    <label className="block text-gray-700 font-semibold mb-2" htmlFor="email">
                        Email
                    </label>
                    <input
                        type="email"
                        id="email"
                        className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-400"
                        placeholder="you@example.com"
                        required
                    />
                </div>
                <div>
                    <label className="block text-gray-700 font-semibold mb-2" htmlFor="message">
                        Message
                    </label>
                    <textarea
                        id="message"
                        rows="5"
                        className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-400"
                        placeholder="How can we help you?"
                        required
                    ></textarea>
                </div>
                <button
                    type="submit"
                    className="w-full bg-purple-700 text-white font-semibold py-2 px-4 rounded hover:bg-purple-800 transition"
                >
                    Send Message
                </button>
            </form>
        </div>
    )
}

export default Contact
