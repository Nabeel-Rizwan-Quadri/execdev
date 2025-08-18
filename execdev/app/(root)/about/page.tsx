export default function AboutPage() {
  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto', color: '#fff', backgroundColor: '#121212', minHeight: '100vh' }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '2rem' }}>About Yasan Malik</h1>
      
      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: '#fff' }}>Professional Background</h2>
        <p style={{ lineHeight: '1.7', fontSize: '1.1rem', marginBottom: '1.5rem' }}>
          Highly skilled Lead Software Engineer with over 6 years of experience building scalable SaaS platforms and managing end-to-end software development life cycles. Adept at leading cross-functional teams in AGILE environments, with expertise in Test-Driven Development (TDD) and Continuous Integration/Continuous Deployment (CI/CD) pipelines to deliver maintainable, high-quality solutions.
        </p>
        <p style={{ lineHeight: '1.7', fontSize: '1.1rem' }}>
          Proficient in both back-end and front-end development, specializing in TypeScript, Flutter, Python, and Supabase. Demonstrated success in delivering complex real-time tracking, dynamic database management solutions, and user-centric designs, with a strong focus on optimising profitability and enhancing seamless user experiences.
        </p>
      </section>

      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: '#fff' }}>Professional Experience</h2>
        
        <div style={{ marginBottom: '2rem', padding: '1.5rem', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}>
          <h3 style={{ fontSize: '1.3rem', fontWeight: '600', marginBottom: '0.5rem' }}>Lead Software & ML Engineer</h3>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '1rem' }}>SCHEDDIO - Miami, United States | Sept 2024 - Current</p>
          <ul style={{ color: 'rgba(255,255,255,0.8)', lineHeight: '1.6' }}>
            <li>Architected scalable SaaS platforms using microservices for multi-tenant environments</li>
            <li>Led SCRUM & AGILE teams with sprint planning and retrospectives</li>
            <li>Implemented TDD reducing defect rates by 25%</li>
            <li>Developed RESTful APIs and webhooks for Google Calendar, Maps, and Analytics integration</li>
            <li>Managed CI/CD pipelines with GitHub Actions, reducing release cycles by 20%</li>
          </ul>
        </div>

        <div style={{ marginBottom: '2rem', padding: '1.5rem', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}>
          <h3 style={{ fontSize: '1.3rem', fontWeight: '600', marginBottom: '0.5rem' }}>Lead Software & ML Engineer</h3>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '1rem' }}>Fast Promo Media - Miami, United States | Dec 2023 - Sept 2024</p>
          <ul style={{ color: 'rgba(255,255,255,0.8)', lineHeight: '1.6' }}>
            <li>Developed SaaS solution for sales, orders, and inquiries with PostgreSQL and Supabase</li>
            <li>Created Google Calendar and Maps integrations improving efficiency by 25%</li>
            <li>Architected secure TypeScript-based backend with serverless architecture</li>
            <li>Increased company profit margin by 30% through system automation</li>
          </ul>
        </div>

        <div style={{ marginBottom: '2rem', padding: '1.5rem', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}>
          <h3 style={{ fontSize: '1.3rem', fontWeight: '600', marginBottom: '0.5rem' }}>Senior Software Engineer</h3>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '1rem' }}>The Light House Technology - Islamabad, Pakistan | Jan 2023 - Dec 2023</p>
          <ul style={{ color: 'rgba(255,255,255,0.8)', lineHeight: '1.6' }}>
            <li>Led comprehensive testing efforts across 10+ device configurations</li>
            <li>Architected live video streaming platform with Agora SDK and FaceUnity Beauty-Kit</li>
            <li>Optimized application performance by 20% through native plugin development</li>
            <li>Reduced app size by 40% using R8 optimization and compression techniques</li>
          </ul>
        </div>
      </section>

      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: '#fff' }}>Education</h2>
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1.3rem', fontWeight: '600' }}>M.S. Artificial Intelligence</h3>
          <p style={{ color: 'rgba(255,255,255,0.8)' }}>Brandenburgische Technische Universität Cottbus-Senftenberg | 2025 - Current</p>
        </div>
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1.3rem', fontWeight: '600' }}>B.S. Computer Science</h3>
          <p style={{ color: 'rgba(255,255,255,0.8)' }}>University of Lahore | 2018 - 2022 | GPA: 3.7/4</p>
        </div>
      </section>

      <section>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: '#fff' }}>Languages</h2>
        <p style={{ lineHeight: '1.7', fontSize: '1.1rem' }}>
          <strong>Native:</strong> Urdu<br/>
          <strong>English:</strong> C1-C2 Level (Professional proficiency)<br/>
          <strong>German:</strong> A2 Level (Elementary)
        </p>
      </section>
    </div>
  )
}
