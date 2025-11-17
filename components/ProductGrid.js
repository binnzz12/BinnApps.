function ProductGrid({ onBuyProduct }) {
  try {
    const products = [
      { name: 'Netflix Premium', price: 45000, duration: '1 Bulan', icon: 'tv', popular: true },
      { name: 'Spotify Premium', price: 25000, duration: '1 Bulan', icon: 'music', popular: true },
      { name: 'YouTube Premium', price: 35000, duration: '1 Bulan', icon: 'youtube', popular: true },
      { name: 'Canva Pro', price: 40000, duration: '1 Bulan', icon: 'palette', popular: false },
      { name: 'CapCut Pro', price: 30000, duration: '1 Bulan', icon: 'video', popular: false },
      { name: 'Microsoft Office', price: 150000, duration: '1 Tahun', icon: 'file-text', popular: false },
    ];

    return (
      <section className="py-20 bg-gradient-to-b from-transparent to-[var(--dark-bg)]" data-name="product-grid" data-file="components/ProductGrid.js">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Aplikasi Premium Terpopuler</h2>
            <p className="text-[var(--text-secondary)] text-lg">Dapatkan akses ke ratusan aplikasi premium dengan harga terjangkau</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {products.map((product, index) => (
              <ProductCard key={index} {...product} onBuy={onBuyProduct} />
            ))}
          </div>
          
          <div className="text-center">
            <a href="marketplace.html" className="btn-primary text-lg">
              Lihat Semua Aplikasi
            </a>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('ProductGrid component error:', error);
    return null;
  }
}
