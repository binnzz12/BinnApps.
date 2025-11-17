function DashboardApp() {
  try {
    const [activeTab, setActiveTab] = React.useState('overview');
    const [showWithdrawModal, setShowWithdrawModal] = React.useState(false);
    const [showAddProductModal, setShowAddProductModal] = React.useState(false);

    return (
      <div className="min-h-screen" data-name="dashboard-app" data-file="dashboard-app.js">
        <Header />
        
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold">Dashboard Seller</h1>
            <button onClick={() => setShowAddProductModal(true)} className="btn-primary">
              <span className="flex items-center gap-2">
                <div className="icon-plus text-xl"></div>
                Tambah Produk
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <WalletCard onWithdraw={() => setShowWithdrawModal(true)} />
            
            <div className="neon-card">
              <div className="flex items-center justify-between mb-4">
                <div className="icon-shopping-bag text-2xl text-green-500"></div>
                <span className="text-sm text-[var(--text-secondary)]">Total Penjualan</span>
              </div>
              <div className="text-3xl font-bold">127</div>
              <div className="text-sm text-green-500 mt-2">+12% dari bulan lalu</div>
            </div>
            
            <div className="neon-card">
              <div className="flex items-center justify-between mb-4">
                <div className="icon-package text-2xl text-blue-500"></div>
                <span className="text-sm text-[var(--text-secondary)]">Produk Aktif</span>
              </div>
              <div className="text-3xl font-bold">8</div>
              <div className="text-sm text-[var(--text-secondary)] mt-2">Semua kategori</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <RevenueChart />
            <TransactionList />
          </div>
        </div>

        {showWithdrawModal && <WithdrawModal onClose={() => setShowWithdrawModal(false)} />}
        {showAddProductModal && <AddProductModal onClose={() => setShowAddProductModal(false)} />}
        
        <Footer />
      </div>
    );
  } catch (error) {
    console.error('DashboardApp error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<DashboardApp />);