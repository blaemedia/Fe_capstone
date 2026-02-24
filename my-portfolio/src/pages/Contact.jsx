function Contact() {
  return (
    <div className="min-h-screen bg-gray-200 text-white flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-2xl bg-gray-300 p-10 rounded-lg shadow-lg">
        
        <h2 className="text-3xl font-bold mb-6 text-gray-500">
          Contact Me
        </h2>

        <p className="text-gray-400 mb-8">
          Got a project, collaboration, or job opportunity? Send me a message.
        </p>

        <form className="space-y-6">
          
          {/* Name */}
          <div>
            <label className="block text-sm mb-2 text-gray-400">
              Name
            </label>
            <input
              type="text"
              placeholder="Your name"
              className="w-full p-3 rounded-md bg-gray-50 border text-gray-600 border-gray-500 focus:outline-none focus:border-[#EA0000]"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm mb-2 text-gray-400">
              Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full p-3 rounded-md text-gray-600 bg-gray-50 border-gray-700 focus:outline-none focus:border-gray-500"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm mb-2 text-gray-400">
              Message
            </label>
            <textarea
              rows="5"
              placeholder="Tell me about your project..."
              className="w-full p-3 rounded-md bg-gray-50 text-gray-600 border border-gray-700 focus:outline-none focus:border-[#EA0000]"
            ></textarea>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-gray-500 hover:bg-[#EA0000] transition text-white font-bold py-3 rounded-md"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  )
}

export default Contact