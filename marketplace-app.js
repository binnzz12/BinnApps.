function MarketplaceApp() {
  try {
    const [category, setCategory] = React.useState('all');
    const [searchQuery, setSearchQuery] = React.useState('');
    const [selectedProduct, setSelectedProduct] = React.useState(null);

    const handleBuyProduct = (product) => {
      setSelectedProduct(product);
    };

    const handleCloseCheckout = () => {
      setSelectedProduct(null);
    };

    const allProducts = [
      { name: 'Netflix Premium', price: 45000, duration: '1 Bulan', icon: 'tv', category: 'streaming', popular: true },
      { name: 'Spotify Premium', price: 25000, duration: '1 Bulan', icon: 'music', category: 'streaming', popular: true },
      { name: 'YouTube Premium', price: 35000, duration: '1 Bulan', icon: 'youtube', category: 'streaming', popular: true },
      { name: 'Canva Pro', price: 40000, duration: '1 Bulan', icon: 'palette', category: 'design', popular: false },
      { name: 'CapCut Pro', price: 30000, duration: '1 Bulan', icon: 'video', category: 'editing', popular: false },
      { name: 'Microsoft Office', price: 150000, duration: '1 Tahun', icon: 'file-text', category: 'productivity', popular: false },
      { name: 'Disney+ Hotstar', price: 40000, duration: '1 Bulan', icon: 'tv', category: 'streaming', popular: false },
      { name: 'Adobe Creative Cloud', price: 200000, duration: '1 Bulan', icon: 'image', category: 'design', popular: false },
      { name: 'iCloud Storage 50GB', price: 15000, duration: '1 Bulan', icon: 'cloud', category: 'storage', popular: false },
    ];

    const categories = [
      { id: 'all', name: 'Semua' },
      { id: 'streaming', name: 'Streaming' },
      { id: 'design', name: 'Design' },
      { id: 'editing', name: 'Editing' },
      { id: 'productivity', name: 'Productivity' },
      { id: 'storage', name: 'Storage' },
    ];

    const filteredProducts = allProducts.filter(product => {
      const matchCategory = category === 'all' || product.category === category;
      const matchSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });

    return (
      <div className="min-h-screen" data-name="marketplace-app" data-file="marketplace-app.js">
        <Header />
        
        <section className="py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold mb-8">Marketplace Aplikasi Premium</h1>
            
            <div className="mb-8">
              <input
                type="text"
                placeholder="Cari aplikasi..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[var(--card-bg)] border border-purple-500/30 rounded-lg px-6 py-4 text-white placeholder-[var(--text-secondary)] focus:outline-none focus:border-[var(--primary-color)]"
              />
            </div>
            
            <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`px-6 py-2 rounded-lg font-semibold whitespace-nowrap transition-all ${
                    category === cat.id
                      ? 'bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] text-white'
                      : 'bg-[var(--card-bg)] text-[var(--text-secondary)] hover:text-white'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, index) => (
                <ProductCard key={index} {...product} onBuy={handleBuyProduct} />
              ))}
            </div>
          </div>
        </section>
        
        <Footer />
        {selectedProduct && (
          <CheckoutModal product={selectedProduct} onClose={handleCloseCheckout} />
        )}
      </div>
    );
  } catch (error) {
    console.error('MarketplaceApp error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<MarketplaceApp />);