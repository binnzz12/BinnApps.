function CheckoutModal({ product, onClose }) {
  try {
    const [formData, setFormData] = React.useState({
      name: '',
      email: '',
      phone: ''
    });
    const [orderStatus, setOrderStatus] = React.useState('form');

    const handleSubmit = (e) => {
      e.preventDefault();
      setOrderStatus('payment');
    };

    const handlePaymentConfirm = () => {
      setOrderStatus('processing');
      setTimeout(() => {
        setOrderStatus('success');
      }, 2000);
    };

    return (
      <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4" data-name="checkout-modal" data-file="components/CheckoutModal.js">
        <div className="neon-card max-w-lg w-full max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold">Checkout</h3>
            <button onClick={onClose} className="text-[var(--text-secondary)] hover:text-white">
              <div className="icon-x text-xl"></div>
            </button>
          </div>

          {orderStatus === 'form' && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="bg-[var(--dark-bg)]/30 rounded-lg p-4 mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[var(--primary-color)]/20 to-[var(--secondary-color)]/20 rounded-lg flex items-center justify-center">
                    <div className={`icon-${product.icon} text-2xl text-[var(--primary-color)]`}></div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold">{product.name}</h4>
                    <p className="text-sm text-[var(--text-secondary)]">{product.duration}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-[var(--primary-color)]">Rp {product.price.toLocaleString()}</div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm mb-2">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Masukkan nama lengkap"
                  className="w-full bg-[var(--dark-bg)] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--primary-color)]"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="email@contoh.com"
                  className="w-full bg-[var(--dark-bg)] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--primary-color)]"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Nomor WhatsApp</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  placeholder="08xxxxxxxxxx"
                  className="w-full bg-[var(--dark-bg)] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--primary-color)]"
                />
              </div>

              <button type="submit" className="w-full btn-primary">
                Lanjut ke Pembayaran
              </button>
            </form>
          )}

          {orderStatus === 'payment' && (
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <div className="icon-smartphone text-3xl text-white"></div>
                </div>
                <h4 className="text-xl font-bold mb-2">Pembayaran DANA</h4>
                <p className="text-[var(--text-secondary)] mb-4">Transfer ke nomor DANA berikut:</p>
                <div className="neon-card bg-blue-500/10 mb-6">
                  <div className="text-3xl font-bold text-blue-400 mb-2">+6285330105729</div>
                  <div className="text-sm text-[var(--text-secondary)]">a.n. BinnApps Official</div>
                </div>
                <div className="neon-card bg-[var(--dark-bg)]/30 mb-6">
                  <div className="text-sm text-[var(--text-secondary)] mb-1">Total Pembayaran</div>
                  <div className="text-3xl font-bold text-[var(--primary-color)]">Rp {product.price.toLocaleString()}</div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="icon-check-circle text-green-500 text-lg mt-1"></div>
                  <div className="text-sm">Transfer sejumlah <strong>Rp {product.price.toLocaleString()}</strong> ke nomor DANA di atas</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="icon-check-circle text-green-500 text-lg mt-1"></div>
                  <div className="text-sm">Klik tombol "Sudah Transfer" setelah pembayaran selesai</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="icon-check-circle text-green-500 text-lg mt-1"></div>
                  <div className="text-sm">Pesanan akan diproses dalam 1-5 menit</div>
                </div>
              </div>

              <button onClick={handlePaymentConfirm} className="w-full btn-primary">
                Sudah Transfer
              </button>
              <button onClick={onClose} className="w-full btn-secondary">
                Batal
              </button>
            </div>
          )}

          {orderStatus === 'processing' && (
            <div className="text-center py-8">
              <div className="w-16 h-16 border-4 border-[var(--primary-color)] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <h4 className="text-xl font-bold mb-2">Memproses Pembayaran</h4>
              <p className="text-[var(--text-secondary)]">Mohon tunggu sebentar...</p>
            </div>
          )}

          {orderStatus === 'success' && (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="icon-check text-3xl text-white"></div>
              </div>
              <h4 className="text-xl font-bold mb-2">Pembayaran Berhasil!</h4>
              <p className="text-[var(--text-secondary)] mb-6">Pesanan Anda sedang diproses. Detail pesanan akan dikirim ke email dan WhatsApp Anda.</p>
              <div className="neon-card bg-[var(--dark-bg)]/30 mb-6">
                <div className="text-sm text-[var(--text-secondary)] mb-2">Order ID</div>
                <div className="font-mono text-[var(--primary-color)]">#BNN{Date.now().toString().slice(-6)}</div>
              </div>
              <button onClick={onClose} className="w-full btn-primary">
                Selesai
              </button>
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('CheckoutModal component error:', error);
    return null;
  }
}