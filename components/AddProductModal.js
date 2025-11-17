function AddProductModal({ onClose }) {
  try {
    const [formData, setFormData] = React.useState({
      name: '',
      price: '',
      duration: '1 Bulan',
      category: 'streaming',
      description: ''
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      alert(`Produk "${formData.name}" berhasil ditambahkan!`);
      onClose();
    };

    return (
      <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" data-name="add-product-modal" data-file="components/AddProductModal.js">
        <div className="neon-card max-w-lg w-full max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold">Tambah Produk Baru</h3>
            <button onClick={onClose} className="text-[var(--text-secondary)] hover:text-white">
              <div className="icon-x text-xl"></div>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm mb-2">Nama Aplikasi</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="Contoh: Netflix Premium"
                className="w-full bg-[var(--dark-bg)] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--primary-color)]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-2">Harga (Rp)</label>
                <input
                  type="number"
                  required
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: e.target.value})}
                  placeholder="45000"
                  className="w-full bg-[var(--dark-bg)] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--primary-color)]"
                />
              </div>
              <div>
                <label className="block text-sm mb-2">Durasi</label>
                <select
                  value={formData.duration}
                  onChange={(e) => setFormData({...formData, duration: e.target.value})}
                  className="w-full bg-[var(--dark-bg)] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--primary-color)]"
                >
                  <option value="1 Bulan">1 Bulan</option>
                  <option value="3 Bulan">3 Bulan</option>
                  <option value="6 Bulan">6 Bulan</option>
                  <option value="1 Tahun">1 Tahun</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2">Kategori</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="w-full bg-[var(--dark-bg)] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--primary-color)]"
              >
                <option value="streaming">Streaming</option>
                <option value="design">Design</option>
                <option value="editing">Editing</option>
                <option value="productivity">Productivity</option>
                <option value="storage">Storage</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-2">Deskripsi</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                rows="3"
                placeholder="Deskripsi produk..."
                className="w-full bg-[var(--dark-bg)] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--primary-color)]"
              />
            </div>

            <button type="submit" className="w-full btn-primary">
              Tambah Produk
            </button>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error('AddProductModal component error:', error);
    return null;
  }
}