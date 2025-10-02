import React, { useState, useEffect } from 'react';
import './App.css';
import Section from './components/Section';

function App() {
  const [currentTime, setCurrentTime] = useState('');
  const [currentDate, setCurrentDate] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [currentTheme, setCurrentTheme] = useState('dark');
  const [currentWallpaper, setCurrentWallpaper] = useState(0);

  // ⚡️ CONFIGURAÇÃO DOS WALLPAPERS - ALTERE AQUI ⚡️
  const WALLPAPERS = {
    dark: [
      '/wallpapers/dark-1.jpg',
      '/wallpapers/dark-2.jpg', 
      '/wallpapers/dark-3.jpg',
      '/wallpapers/dark-4.jpg'
    ],
    light: [
      '/wallpapers/light-1.jpg',
      '/wallpapers/light-2.jpg',
      '/wallpapers/light-3.jpg',
      '/wallpapers/light-4.jpg'
    ]
  };

  const sections = [
    {
      title: "SOCIALS",
      items: ["Twitter", "Reddit", "YouTube", "Email"]
    },
    {
      title: "LINUX",
      items: ["CachyOS", "ArchWiki", "Flathub", "AUR"]
    },
    {
      title: "TOOLS",
      items: ["GitHub", "FIAP", "Notion", "Teams"]
    },
    {
      title: "IA",
      items: ["ChatGPT", "DeepSeek", "Gemini", "Lovable"]
    },
    {
      title: "FAVORITES",
      items: ["lh:3000", "lh:8080", "lh:5173", "lh:8888"]
    }
  ];

  // Links rápidos com atalhos numéricos (1-9)
  const quickLinks = {
    '1': { name: 'YouTube', url: 'https://youtube.com' },
    '2': { name: 'ChatGPT', url: 'https://chat.openai.com' },
    '3': { name: 'Notion', url: 'https://www.notion.so' },
    '4': { name: 'Teams', url: 'https://teams.microsoft.com' },
    '5': { name: 'GitHub', url: 'https://github.com' },
    '6': { name: 'Email', url: 'https://mail.proton.me' },
    '7': { name: 'Flathub', url: 'https://flathub.org' },
    '8': { name: 'FIAP', url: 'https://on.fiap.com.br/' },
    '9': { name: 'DeepSeek', url: 'https://chat.deepseek.com' }
  };

  // Função para trocar wallpaper
  const nextWallpaper = () => {
    const wallpapers = WALLPAPERS[currentTheme];
    setCurrentWallpaper((prev) => (prev + 1) % wallpapers.length);
  };

  // Detectar tema do sistema/navegador
  useEffect(() => {
    const detectSystemTheme = () => {
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        setCurrentTheme('dark');
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        setCurrentTheme('light');
        document.documentElement.setAttribute('data-theme', 'light');
      }
    };

    detectSystemTheme();

    // Ouvir mudanças no tema do sistema
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleThemeChange = (e) => {
      const newTheme = e.matches ? 'dark' : 'light';
      setCurrentTheme(newTheme);
      setCurrentWallpaper(0); // Reset para primeiro wallpaper do novo tema
      document.documentElement.setAttribute('data-theme', newTheme);
    };

    mediaQuery.addEventListener('change', handleThemeChange);
    return () => mediaQuery.removeEventListener('change', handleThemeChange);
  }, []);

  // Atualizar relógio
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      
      const time = now.toLocaleTimeString('en-US', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit'
      });
      
      const date = now.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
      }).toUpperCase();
      
      setCurrentTime(time);
      setCurrentDate(date);
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  // Detectar teclas de atalho
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Atalho para search: Ctrl+K ou /
      if ((e.ctrlKey && e.key === 'k') || e.key === '/') {
        e.preventDefault();
        setShowSearch(true);
        setTimeout(() => {
          const searchInput = document.querySelector('.search-input');
          if (searchInput) searchInput.focus();
        }, 100);
      }
      
      // Atalhos numéricos (1-9)
      if (e.key >= '1' && e.key <= '9' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const link = quickLinks[e.key];
        if (link) {
          window.open(link.url, '_blank');
        }
      }

      // Atalho para trocar wallpaper: Ctrl+C
      if (e.ctrlKey && e.key === 'c') {
        e.preventDefault();
        nextWallpaper();
      }
      
      // Esconder search bar com Escape
      if (e.key === 'Escape' && showSearch) {
        setShowSearch(false);
        setSearchQuery('');
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [showSearch, quickLinks, currentTheme]);

  // Função de pesquisa
  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      const searchUrl = `https://duckduckgo.com/?q=${encodeURIComponent(searchQuery)}`;
      window.open(searchUrl, '_blank');
      setSearchQuery('');
      setShowSearch(false);
    }
  };

  // Fechar search bar ao clicar fora
  const handleSearchBlur = (e) => {
    setTimeout(() => {
      if (!searchQuery.trim()) {
        setShowSearch(false);
      }
    }, 200);
  };

  // Wallpaper atual baseado no tema e índice
  const currentWallpaperPath = WALLPAPERS[currentTheme][currentWallpaper];

  return (
    <div className="app">
      {/* Fundo com wallpaper baseado no tema */}
      <div 
        className="wallpaper-background"
        style={{ 
          backgroundImage: `url(${currentWallpaperPath})`,
        }}
        data-theme={currentTheme}
      ></div>
      
      {/* Botão para trocar wallpaper */}
      <button 
        className="wallpaper-changer"
        onClick={nextWallpaper}
        title="Change Wallpaper (Ctrl+C)"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M4 4h7V2H4c-1.1 0-2 .9-2 2v7h2V4zm6 9l-4 5h12l-3-4-2.03 2.71L10 13zm7-4.5c0-.83-.67-1.5-1.5-1.5S14 7.67 14 8.5s.67 1.5 1.5 1.5S17 9.33 17 8.5zM20 2h-7v2h7v7h2V4c0-1.1-.9-2-2-2zm0 18h-7v2h7c1.1 0 2-.9 2-2v-7h-2v7zM4 13H2v7c0 1.1.9 2 2 2h7v-2H4v-7z"/>
        </svg>
      </button>
      
      <div className="header">
        <div className="date">{currentDate}</div>
        <div className="time">{currentTime}</div>
        
        {/* Barra de Pesquisa */}
        {showSearch && (
          <div className="search-container">
            <div className="search-input-wrapper">
              <input
                type="text"
                placeholder="Search DuckDuckGo..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleSearch}
                onBlur={handleSearchBlur}
                className="search-input"
                autoFocus
              />
              <button 
                className="search-close"
                onClick={() => {
                  setShowSearch(false);
                  setSearchQuery('');
                }}
              >
                ×
              </button>
            </div>
            <span className="search-hint">Press Enter to search • ESC to close</span>
          </div>
        )}
        
        {/* Instruções de atalhos */}
        {!showSearch && (
          <div className="shortcuts-info">
            <div className="shortcut-item">
              <kbd>Ctrl</kbd> + <kbd>K</kbd> or <kbd>/</kbd> to search
            </div>
            <div className="shortcut-item">
              <kbd>1</kbd>-<kbd>9</kbd> for quick links • <kbd>Ctrl</kbd> + <kbd>C</kbd> to change wallpaper
            </div>
            <div className="shortcut-item" style={{ fontSize: '12px', opacity: 0.7 }}>
              Theme: Catppuccin {currentTheme === 'dark' ? 'Mocha' : 'Latte'} • Wallpaper: {currentWallpaper + 1}/{WALLPAPERS[currentTheme].length}
            </div>
          </div>
        )}
      </div>
      
      <div className="main-content">
        {sections.map((section, index) => (
          <Section
            key={index}
            title={section.title}
            items={section.items}
          />
        ))}
      </div>
    </div>
  );
}

export default App;