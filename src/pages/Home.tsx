import { Link } from "react-router-dom";

export default function Home() {
  const features = [
    { icon: "🤖", title: "AI Assistance", desc: "Get intelligent suggestions to enhance your resume content" },
    { icon: "📊", title: "Score Tracking", desc: "See your resume score improve in real-time" },
    { icon: "🎨", title: "Modern Templates", desc: "Choose from professionally designed templates" },
    { icon: "⚡", title: "Fast & Easy", desc: "Build your resume in minutes, not hours" },
    { icon: "📱", title: "Mobile Ready", desc: "Works seamlessly on all devices" },
    { icon: "💾", title: "Export as PDF", desc: "Download and share your resume instantly" },
  ];

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Hero Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-6 sm:space-y-8 order-2 md:order-1">
          <div className="space-y-3 sm:space-y-4">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Build Your Perfect Resume
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400">
              Create a professional resume in minutes with our AI-powered builder. Get instant feedback, improve your score, and land your dream job.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Link
              to="/builder"
              className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all text-center text-sm sm:text-base"
            >
              Get Started Now
            </Link>
            <a
              href="#features"
              className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-gray-300 dark:border-slate-600 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-slate-900 transition-all text-center text-sm sm:text-base"
            >
              Learn More
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-4 sm:pt-8">
            <div className="text-center">
              <p className="text-xl sm:text-3xl font-bold text-blue-600">1000+</p>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Users</p>
            </div>
            <div className="text-center">
              <p className="text-xl sm:text-3xl font-bold text-purple-600">95%</p>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Success Rate</p>
            </div>
            <div className="text-center">
              <p className="text-xl sm:text-3xl font-bold text-pink-600">⚡</p>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">AI-Powered</p>
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative order-1 md:order-2">
          <div className="w-full h-48 sm:h-64 md:h-80 lg:h-96 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl border border-blue-200 dark:border-blue-800 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl sm:text-6xl mb-2 sm:mb-4">📄</div>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 font-semibold">
                Professional Resume
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="space-y-6 sm:space-y-8">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center">Why Choose Us?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-6 bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-slate-700 hover:shadow-lg hover:scale-105 transition-all"
            >
              <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">{feature.icon}</div>
              <h3 className="text-base sm:text-lg font-semibold mb-1 sm:mb-2 text-gray-900 dark:text-gray-100">
                {feature.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-12 text-center text-white">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
          Ready to Build Your Resume?
        </h2>
        <p className="text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 text-blue-100">
          Join thousands of job seekers who have successfully landed their dream jobs
        </p>
        <Link
          to="/builder"
          className="inline-block px-6 sm:px-8 py-3 sm:py-4 bg-white text-blue-600 rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all text-sm sm:text-base"
        >
          Start Building →
        </Link>
      </section>
    </div>
  );
}
