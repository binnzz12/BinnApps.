function Footer() {
  try {
    return (
      <footer className="bg-[var(--dark-bg)] border-t border-purple-500/20 py-12" data-name="footer" data-file="components/Footer.js">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-[var(--primary-color)] to-[var(--secondary-color)] rounded-lg flex items-center justify-center">
                  <div className="icon-zap text-xl text-white"></div>
                </div>
                <span className="text-2xl font-bold">BinnApps</span>
              </div>
              <p className="text-[var(--text-secondary)]">Platform marketplace digital terpercaya untuk aplikasi premium dengan sistem keuangan realtime</p>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-4">Menu</h3>
              <ul className="space-y-2">
                <li><a href="index.html" className="text-[var(--text-secondary)] hover:text-[var(--primary-color)]">Beranda</a></li>
                <li><a href="marketplace.html" className="text-[var(--text-secondary)] hover:text-[var(--primary-color)]">Marketplace</a></li>
                <li><a href="register-seller.html" className="text-[var(--text-secondary)] hover:text-[var(--primary-color)]">Daftar Seller</a></li>
                <li><a href="dashboard.html" className="text-[var(--text-secondary)] hover:text-[var(--primary-color)]">Dashboard</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-4">Pembayaran Resmi</h3>
              <div className="neon-card">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                    <div className="icon-smartphone text-2xl text-white"></div>
                  </div>
                  <div>
                    <div className="text-sm text-[var(--text-secondary)]">DANA</div>
                    <div className="font-bold">+6285330105729</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-purple-500/20 pt-8 text-center text-[var(--text-secondary)]">
            <p>&copy; 2025 BinnApps. All rights reserved.</p>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}