import React from 'react';
import { useLocation, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import blogContents from '../data/blogContents.json';

const projectToBlogKey = {
  "Bharat Ayurveda (Next Big Elixir)": "bnb Elixir",
  "Algo Sandbox Studio": "bnb algo",
  "Next Big Cinema": "bnb cinema",
  "Next Big Rail": "bnb Rail",
  "Next Big EV": "bnb EV",
  "Next Big Waste": "bnb Waste",
  "Next Big Road-solar": "bnb Road-Solar",
  "Next Big Water": "bnb Water",
  "Next Big Decentralised System": "bnb decentralised system",
  "Next Big Meets": "bnb meets",
  "Next Big Exam": "bnb Exam",
  "Next Big Lifestyle": "bnb Lifestyle",
  "Next Big Schooling": "bnb schooling",
  "Next Big IT Solutions": "bnb IT solution",
  "Next Big Employment": "bnb employment",
  "Next Big SOP Systems": "bnb Standard operating system",
  "Next Big Event": "bnb events",
  "Next Big Club House": "bnb clubhouse",
  "Next Big MySpace Dairy-workspace": "bnb workspace",
  "Next Big IP (Law, Police, Housing)": "bnbip law-h",
  "Next Big Aeropolis": "bnberopolis city",
  "Next Big Car": "bnbcar",
  "Next Big City": "bnbcity",
  "Next Big Recycled City": "bnbrecycled city",
  "Next Big Tech": "bnbtech",
  "Next Big Energy": "bnbenergy",
  "Next Big Thing -Gauntlet Game": "bnb thing-gauntlet game",
  "Next Big Pod": "Next Big Pod",
  "Next Big Human-Civilisation": "bnb Human-Civilisation",
  "Next Big App": "bnb App",
  "Next big FinTech": "bnb Fintech",
  "Bharat Next Big Quantum opening": "bnb Quantum Opening",
  "Next Big Comics": "bnb comics",
  "Next Big algo": "bnb algo"
};

export default function ProjectBlog() {
  const location = useLocation();
  const navigate = useNavigate();
  const project = location.state?.project;

  // If there is no project state, redirect back to dashboard
  if (!project) {
    return <Navigate to="/" replace />;
  }

  const blogKey = projectToBlogKey[project.name];
  const customBlogContent = blogKey ? blogContents[blogKey] : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem', paddingBottom: '4rem' }}>
      <section style={{ 
        textAlign: 'center', 
        marginTop: '2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative'
      }}>
        <div className="glass-panel" style={{ padding: '4rem 2rem', maxWidth: '800px', width: '100%', margin: '0 auto' }}>
          
          <button 
            onClick={() => navigate(-1)} 
            className="btn btn-secondary" 
            style={{ position: 'absolute', top: '2rem', left: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem' }}
          >
            <ArrowLeft size={18} /> Back
          </button>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.5)', borderRadius: '2rem', marginBottom: '2rem', border: `1px solid ${project.color || 'rgba(255,255,255,0.8)'}` }}>
            <BookOpen size={16} color={project.color || 'var(--color-text)'} />
            <span style={{ fontSize: '0.875rem', letterSpacing: '0.05em', color: 'var(--color-text-muted)', fontWeight: 600 }}>PROJECT OVERVIEW</span>
          </div>
          
          <h1 style={{ fontSize: '4.5rem', marginBottom: '1.5rem', lineHeight: '1.1', fontWeight: 800, color: 'var(--color-text)' }}>
            {project.name.split(' (')[0]}
            {project.name.includes('(') && <span style={{ display: 'block', fontSize: '2rem', color: project.color || 'var(--color-text-muted)' }}>{project.name.match(/\(([^)]+)\)/)[1]}</span>}
          </h1>
          
          <p style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto 2.5rem', fontWeight: 400 }}>
            {project.desc}
          </p>

          <div style={{ textAlign: 'left', marginTop: '3rem', borderTop: '1px solid rgba(0,0,0,0.1)', paddingTop: '3rem' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', fontWeight: 700 }}>About the Project</h2>
            {customBlogContent ? (
              <div style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', lineHeight: '1.8', marginBottom: '1.5rem', whiteSpace: 'pre-wrap' }}>
                {customBlogContent}
              </div>
            ) : (
              <>
                <p style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                  Welcome to the official blog and overview page for <strong>{project.name}</strong>. 
                  This initiative is designed to push the boundaries of innovation in its respective domain. 
                  By integrating advanced technology with strategic implementation, we aim to build robust, scalable solutions for the future.
                </p>
                <p style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                  Our platform offers comprehensive features tailored to the specific needs of this ecosystem. 
                  Stay tuned for more updates and deep dives into the technical architecture, operational guidelines, and real-world impacts of this project.
                </p>
              </>
            )}
          </div>

          <div style={{ marginTop: '4rem', padding: '2rem', background: 'rgba(255,255,255,0.3)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.5)' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: 700 }}>
              {project.path ? 'Ready to explore?' : 'In Development'}
            </h3>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
              {project.path 
                ? 'Launch the interactive application platform to experience it firsthand.' 
                : 'This project is currently in active development. Stay tuned for the official launch!'}
            </p>
            
            {project.path && (
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <button 
                  onClick={() => navigate(project.path)}
                  className="btn btn-primary" 
                  style={{ padding: '1rem 2rem', fontSize: '1.1rem', transition: 'all 0.3s ease', backgroundColor: project.color, borderColor: project.color }}
                >
                  Launch {project.name.split(' (')[0]} <ArrowRight size={20} />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
