import React from 'react'

const About = () => {
    return (
        <>
            <h1 className="text-3xl font-bold text-center text-purple-700 pt-6 mb-6">About BitLinks</h1>
            <div className="max-w-6xl mx-auto mt-10 p-8 bg-purple-100 rounded-lg shadow-md min-h-screen flex flex-col justify-center">
                <p className="mb-6 text-gray-700">
                    BitLinks is a simple and efficient URL shortener designed to make sharing links easier and more manageable. With BitLinks, you can quickly convert long, unwieldy URLs into short, memorable links that are perfect for social media, emails, and more.
                </p>
                <ul className="list-disc list-inside space-y-2 mb-6 text-gray-800">
                    <li><span className="font-semibold text-purple-500">Easy to use:</span> Shorten your URLs in just one click.</li>
                    <li><span className="font-semibold text-purple-500">Shareable:</span> Get clean, concise links for effortless sharing.</li>
                    <li><span className="font-semibold text-purple-500">Trackable:</span> Monitor the number of clicks on your shortened links.</li>
                    <li><span className="font-semibold text-purple-500">Secure:</span> Your data and links are handled with privacy in mind.</li>
                    <li><span className="font-semibold text-purple-500">Free:</span> Enjoy all features without any cost.</li>
                </ul>
                <p className="text-lg font-medium text-gray-900 mb-8">
                    Start simplifying your links today with BitLinks!
                </p>
                <div className="bg-purple-50 p-6 rounded-lg shadow-inner mb-8">
                    <h2 className="text-2xl font-semibold text-purple-700 mb-2">Why Choose BitLinks?</h2>
                    <p className="text-gray-700 mb-2">
                        BitLinks stands out with its user-friendly interface and robust features. Whether you are a business owner, a content creator, or just someone who wants to share links easily, BitLinks is tailored for you.
                    </p>
                    <p className="text-gray-700">
                        Our platform is built with modern technologies to ensure speed, reliability, and security. You can trust BitLinks to handle your links efficiently, so you can focus on what matters most—sharing your content with the world.
                    </p>
                </div>
                <div className="flex-1 flex flex-col justify-center">
                    <h2 className="text-xl font-semibold text-purple-600 mb-2">How It Works</h2>
                    <ol className="list-decimal list-inside space-y-1 text-gray-800 mb-6">
                        <li>Paste your long URL into the input box on the homepage.</li>
                        <li>Click the Shorten button.</li>
                        <li>Copy your new, short BitLink and share it anywhere!</li>
                    </ol>
                    <h2 className="text-xl font-semibold text-purple-600 mb-2">Who Can Use BitLinks?</h2>
                    <p className="text-gray-700 mb-4">
                        BitLinks is perfect for everyone—from students and teachers to marketers and developers. If you need to share links, BitLinks is for you!
                    </p>
                    <h2 className="text-xl font-semibold text-purple-600 mb-2">Get Started</h2>
                    <p className="text-gray-700">
                        No sign-up required. Just head to the homepage, paste your link, and start sharing smarter today!
                    </p>
                </div>
            </div>
        </>
    );
}

export default About
