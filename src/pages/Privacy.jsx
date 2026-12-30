import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const content = `
# Privacy Policy

**Effective date: 30 December 2026**

Satish Insights is a personal blog by Satish Chandra Karki. You can read it without creating an account or giving your name or email address.

### Information collected
- **Hosting:** Vercel hosts this site and may process technical information, such as your IP address and browser type, to deliver and protect it.
- **Analytics:** This site does not use analytics.
- **Browser storage:** This site does not set cookies. It saves one item in your browser: a note that you have seen the intro, so it does not play again. You can remove it by clearing this site's data in your browser.
- **Other services:** Pages load their fonts from Google Fonts, so Google receives technical information such as your IP address and browser type.

### If you email me
I receive your email address and message, and use them only to reply to you.

### Contact
Questions about this policy: [satishchandrakarki@gmail.com](mailto:satishchandrakarki@gmail.com)
`;

export default function Privacy() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="container"
      style={{ paddingTop: '60px', paddingBottom: '80px', maxWidth: '800px', minHeight: '80vh' }}
    >
      <div style={{ marginBottom: '32px' }}>
        <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
          <ArrowLeft size={16} /> Back to home
        </Link>
      </div>
      <div className="article-content glass-panel" style={{ padding: '40px' }}>
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
    </motion.main>
  );
}
