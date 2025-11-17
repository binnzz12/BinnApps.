function Header() {
  try {
    return (
      <header className="sticky top-0 z-50 backdrop-blur-lg bg-[var(--dark-bg)]/80 border-b border-purple-500/20" data-name="header" data-file="components/Header.js">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-[var(--primary-color)] to-[var(--secondary-color)] rounded-lg flex items-center justify-center">
                <div className="icon-zap text-xl text-white"></div>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent">BinnApps</span>
            </div>
            
            <nav className="hidden md:flex items-center space-x-6">
              <a href="index.html" className="text-white hover:text-[var(--primary-color)] transition-colors">Beranda</a>
              <a href="marketplace.html" className="text-white hover:text-[var(--primary-color)] transition-colors">Marketplace</a>
              <a href="register-seller.html" className="text-white hover:text-[var(--primary-color)] transition-colors">Daftar Seller</a>
              <a href="dashboard.html" className="text-white hover:text-[var(--primary-color)] transition-colors">Dashboard</a>
            </nav>
            
            <div className="flex items-center space-x-4">
              <button onClick={() => window.location.href = 'dashboard.html'} className="btn-secondary text-sm py-2 flex items-center gap-2">
                <div className="icon-user text-lg"></div>
                Login Developer
              </button>
            </div>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}