export default function Home() {
  return (
    <main className="px-6 py-12 max-w-6xl mx-auto space-y-24">
      {/* Hero Section */}
      <section className="text-center space-y-4">
        <h1 className="text-5xl font-bold tracking-tight text-gray-900">Bartolomé Riera</h1>
        <p className="text-xl text-gray-600">
          Extracting value from data to solve real-world problems.
        </p>
        <a
          href="#contact"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          Get in Touch
        </a>
      </section>

      {/* Services Section */}
      <section className="space-y-6">
        <h2 className="text-3xl font-semibold border-b pb-2">Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              title: 'Data Cleaning & Automation Scripts',
              desc: 'Automation and preprocessing scripts to clean, format, and streamline data workflows using Python, R, or SQL.'
            },
            {
              title: 'Dashboard & Reporting Solutions',
              desc: 'Custom interactive dashboards for monitoring KPIs, trends, and reports using tools like Power BI or Plotly.'
            },
            {
              title: 'Predictive Analytics & ML MVPs',
              desc: 'Build machine learning prototypes to forecast trends and model complex systems.'
            },
            {
              title: 'Web Data Extraction & Transformation',
              desc: 'Custom scraping tools and data pipelines for transforming web or API data into structured formats.'
            },
            {
              title: 'Academic & Research Support',
              desc: 'Statistical analysis, visualizations, and data prep for theses, papers, and academic work.'
            }
          ].map((service, i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
              <h3 className="text-lg font-semibold text-blue-800 mb-2">{service.title}</h3>
              <p className="text-gray-700">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section className="space-y-6">
        <h2 className="text-3xl font-semibold border-b pb-2">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              title: 'InfectoSys',
              desc: 'Medical software for the Infectology area, assisting professionals in data collection and service optimization.'
            },
            {
              title: 'Biogas Prediction',
              desc: 'Machine learning pipeline to predict biogas output from waste composition and process parameters.'
            }
          ].map((project, i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
              <h3 className="text-lg font-semibold text-green-800 mb-2">{project.title}</h3>
              <p className="text-gray-700">{project.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="space-y-4">
        <h2 className="text-3xl font-semibold border-b pb-2">About Me</h2>
        <p className="text-gray-700 leading-relaxed">
          [Insert your bio here.]
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="space-y-4">
        <h2 className="text-3xl font-semibold border-b pb-2">Contact</h2>
        <p className="text-gray-700 text-lg">
          I’m currently open to freelance opportunities, collaborations, or just connecting.
        </p>
        <ul className="text-gray-800 text-lg space-y-2">
          <li>
            Email: <a className="underline text-blue-600" href="mailto:your@email.com">your@email.com</a>
          </li>
          <li>
            LinkedIn: <a className="underline text-blue-600" href="https://www.linkedin.com">linkedin.com/in/yourprofile</a>
          </li>
          <li>
            GitHub: <a className="underline text-blue-600" href="https://www.linkedin.com">github.com/in/yourprofile</a>
          </li>
          <li>
            Book a Call: <a className="underline text-blue-600" href="https://calendly.com">calendly.com/yourname</a>
          </li>
        </ul>
      </section>
    </main>
  );
}
