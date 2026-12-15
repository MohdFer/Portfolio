import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import styles from './Projects.module.css';

const projects = [
  {
    title: 'OzPrint — Self-Hosted Cloud Printing & Document Platform',
    tags: ['Node.js', 'TypeScript', 'React', 'PDF.js', 'Python', 'CUPS', 'WebSockets', 'Docker'],
    desc: 'Built a private, zero-subscription alternative to Google Cloud Print as a self-hosted modular monolith with zero-port-forwarding remote printing via Cloudflare Tunnel, Tailscale, and an outbound @ozprint/agent WebSocket daemon. Engineered a browser PDF workspace featuring PDF.js previewing, non-destructive Fabric.js markup flattened with pdf-lib, 300 DPI rasterized true redaction via a Python worker, smart page slicing, and N-Up layouts. Implemented a reliable CUPS print state machine with idempotency keys and disconnect guardrails, walk-up QR guest kiosk sessions, RBAC, monthly sheet quotas, and immutable audit logs.',
    demoUrl: 'https://ozprint.ozfer.dev',
    githubUrl: 'https://github.com/MohdFer/Ozprint'
  },
  {
    title: 'KOMPASS — Intelligent Tour Coordination & Management App',
    tags: ['Flutter', 'Dart', 'Riverpod', 'Firebase', 'TypeScript', 'OpenStreetMap'],
    desc: 'Engineered a cross-platform mobile application consolidating group tour itineraries, real-time messaging, and emergency SOS alerts into a single role-based platform for organizers and participants. Built consent-based live GPS tracking, interactive mapping, and proximity geofencing around scheduled checkpoints using OpenStreetMap (flutter_map) and Geolocator. Implemented paperless checkpoint attendance via dynamic QR code scanning (mobile_scanner) backed by Cloud Firestore, Firebase Cloud Functions, and FCM push notifications for instant real-time updates.',
    demoUrl: 'https://kompass.publicvm.com'
  },
  {
    title: 'DIY Ubuntu Home Server (topgun) — Self-Hosted Homelab Infrastructure',
    tags: ['Ubuntu Server', 'Cloudflare Tunnel', 'Tailscale', 'systemd', 'tlp'],
    desc: 'Repurposed a low-power laptop (~10–25W idle draw with built-in battery UPS) into a 24/7 Ubuntu Server 24.04 LTS homelab hosting personal web applications like OzPrint and eliteERP. Configured systemd-logind for headless lid-closed operation, GRUB console screen blanking, and battery charge-threshold capping (60%–80% via tlp/sysfs) to preserve long-term battery health. Bypassed ISP CGNAT without router port-forwarding using Cloudflare Tunnel (cloudflared) for custom HTTPS domains and Tailscale for private admin access.'
  },
  {
    title: 'Garments Trading ERP (EliteSoft)',
    tags: ['Electron', 'React.js','Express.js', 'Node.js', 'SQLite', 'Tailwind CSS'],
    desc: 'Engineered an offline-first, production-ready desktop ERP application for garments wholesalers and traders. Built GST-compliant PDF invoice generation and optimized the Windows packaging pipeline.'
  },
  {
    title: 'POS / Inventory Management System',
    tags: ['React', 'Firebase'],
    desc: 'Web-based billing and inventory system with real-time data handling. Designed for multi-device store usage.'
  },
  {
    title: 'AI Music Filter (Concept)',
    tags: ['AI', 'Audio Processing', 'Chrome Extension'],
    desc: 'Chrome extension idea that removes background music and keeps speech. Focuses on AI and audio processing.'
  }
];

const Projects = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    cardsRef.current.forEach((card, index) => {
      if (!card) return;
      gsap.fromTo(card,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          }
        }
      );
    });
  }, []);

  return (
    <section className={styles.projectsSection} ref={sectionRef}>
      <h2 className={styles.title}>Projects</h2>
      <div className={styles.grid}>
        {projects.map((proj, idx) => (
          <div 
            className={`glass-panel magnetic ${styles.card}`} 
            key={idx}
            ref={el => cardsRef.current[idx] = el}
          >
            <h3 className={styles.projTitle}>{proj.title}</h3>
            <div className={styles.tags}>
              {proj.tags.map((tag, i) => (
                <span className={styles.tag} key={i}>{tag}</span>
              ))}
            </div>
            <p className={styles.desc}>{proj.desc}</p>
            {(proj.demoUrl || proj.githubUrl) && (
              <div className={styles.links}>
                {proj.demoUrl && (
                  <a
                    href={proj.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`magnetic ${styles.demoLink}`}
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={16} />
                  </a>
                )}
                {proj.githubUrl && (
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`magnetic ${styles.demoLink}`}
                  >
                    <span>GitHub</span>
                    <FaGithub size={16} />
                  </a>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
