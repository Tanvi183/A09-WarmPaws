import React from "react";

const ErrorPage = () => {
    const handleGoBack = () => {
        window.history.back();
    };

    return (
        <section
        className="relative min-h-screen flex items-center justify-center text-center bg-gray-400 overflow-hidden"
        style={{
            backgroundImage: 'url("https://i.ibb.co.com/0VKn78Wr/bg-1.jpg")',
            backgroundSize: "cover",
            backgroundPosition: "center",
        }}
        >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black opacity-50"></div>

        <div className="relative z-10 px-6">
            <h1 className="text-white text-8xl font-extrabold drop-shadow-lg mb-4">
            404
            </h1>
            <h2 className="text-white text-2xl md:text-3xl font-semibold mb-6 drop-shadow-md">
            Oops! The page you’re looking for doesn’t exist.
            </h2>

            <p className="text-gray-200 mb-8">
            It might have been removed or the link is broken.
            </p>

            <button onClick={ handleGoBack }
            className=" inline-block bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-md text-lg transition duration-300 ease-in-out hover:bg-gradient-to-r hover:from-blue-500 hover:to-green-500 hover:border-transparent cursor-pointer">
                Go Back Home
            </button>
        </div>
        </section>
    );
};

export default ErrorPage;
