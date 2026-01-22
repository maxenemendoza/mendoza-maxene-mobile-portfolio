export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold">Your Name</h1>
            <div className="flex gap-6">
              <a href="#profile" className="hover:text-gray-600">
                Profile
              </a>
              <a href="#about" className="hover:text-gray-600">
                About
              </a>
              <a href="#skills" className="hover:text-gray-600">
                Skills
              </a>
              <a href="#contact" className="hover:text-gray-600">
                Contact
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Profile Section */}
      <section id="profile" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">{/* Profile content */}</div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">About Me</h2>
          {/* About content */}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Skills</h2>
          {/* Skills content */}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Contact Me</h2>
          {/* Contact content */}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p>&copy; 2026 Your Name. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
