import React from 'react';

// Mapeamento de URLs
const linkMap = {
  'Twitter': 'https://twitter.com',
  'Reddit': 'https://reddit.com',
  'YouTube': 'https://youtube.com',
  'Email': 'https://mail.proton.me',
  'Gmail': 'https://gmail.com',
  'CachyOS': 'https://wiki.cachyos.org',
  'ArchWiki': 'https://wiki.archlinux.org',
  'Flathub': 'https://flathub.org',
  'AUR': 'https://aur.archlinux.org',
  'GitHub': 'https://github.com',
  'FIAP': 'https://on.fiap.com.br',
  'Notion': 'https://www.notion.so',
  'Teams': 'https://teams.microsoft.com',
  'ChatGPT': 'https://chat.openai.com',
  'DeepSeek': 'https://chat.deepseek.com',
  'Gemini': 'https://gemini.google.com',
  'Lovable': 'https://lovable.dev',
  'lh:3000': 'http://localhost:3000/',
  'lh:8080': 'http://localhost:8080/',
  'lh:5173': 'http://localhost:5173/',
  'lh:8888': 'http://localhost:8888/'
};

// Mapeamento de atalhos numéricos
const shortcutMap = {
  'YouTube': '1',
  'ChatGPT': '2',
  'Notion': '3',
  'Teams': '4',
  'GitHub': '5',
  'Email': '6',
  'Flathub': '7',
  'FIAP': '8',
  'DeepSeek': '9'
};

const Section = ({ title, items }) => {
  const getUrl = (item) => {
    if (!linkMap[item]) {
      return `https://www.google.com/search?q=${encodeURIComponent(item)}`;
    }
    return linkMap[item];
  };

  const getShortcut = (item) => {
    return shortcutMap[item] || '';
  };

  return (
    <div className="section">
      <h2 className="section-title">{title}</h2>
      <div className="section-items">
        {items.map((item, index) => {
          const shortcut = getShortcut(item);
          return (
            <a 
              key={index} 
              href={getUrl(item)} 
              className="section-item"
              target="_blank"
              rel="noopener noreferrer"
            >
              {shortcut && <span className="shortcut-badge">{shortcut}</span>}
              {!shortcut && <span className="shortcut-dot">•</span>}
              <span className="item-text">{item}</span>
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default Section;