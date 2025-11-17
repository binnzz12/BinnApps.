function RegisterSellerApp() {
  try {
    const [formData, setFormData] = React.useState({
      name: '',
      address: '',
      email: '',
      age: ''
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      const message = `Halo Admin BinnApps! Saya ingin mendaftar sebagai seller:\n\n` +
        `Nama: ${formData.name}\n` +
        `Alamat: ${formData.address}\n` +
        `Email: ${formData.email}\n` +
        `Umur: ${formData.age}\n\n` +
        `Mohon verifikasi akun seller saya. Terima kasih!`;
      
      const whatsappUrl = `https://wa.me/6285330105729?text=${encodeURIComponent(message)}`;
      window.location.href = whatsappUrl;
    };

    return (
      <div className="min-h-screen" data-name="register-seller-app" data-file="register-seller-app.js">
        <Header />
        
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold mb-4">Daftar Jadi Seller</h1>
              <p className="text-[var(--text-secondary)] text-lg">
                Mulai berjualan aplikasi premium dan raih penghasilan dengan BinnApps
              </p>
            </div>

            <div className="neon-card">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Nama Lengkap</label>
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
                  <label className="block text-sm font-semibold mb-2">Alamat Lengkap</label>
                  <textarea
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    placeholder="Masukkan alamat lengkap"
                    rows="3"
                    className="w-full bg-[var(--dark-bg)] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--primary-color)]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Email (Gmail)</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="nama@gmail.com"
                    className="w-full bg-[var(--dark-bg)] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--primary-color)]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Umur</label>
                  <input
                    type="number"
                    required
                    min="17"
                    value={formData.age}
                    onChange={(e) => setFormData({...formData, age: e.target.value})}
                    placeholder="Minimal 17 tahun"
                    className="w-full bg-[var(--dark-bg)] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--primary-color)]"
                  />
                </div>

                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <div className="icon-info text-blue-400 text-xl mt-1"></div>
                    <div className="text-sm text-blue-200">
                      Setelah submit, Anda akan diarahkan ke WhatsApp admin untuk verifikasi akun seller
                    </div>
                  </div>
                </div>

                <button type="submit" className="w-full btn-primary text-lg">
                  <span className="flex items-center justify-center gap-2">
                    <div className="icon-send text-xl"></div>
                    Daftar & Hubungi Admin
                  </span>
                </button>
              </form>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="neon-card text-center">
                <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <div className="icon-check-circle text-2xl text-green-400"></div>
                </div>
                <h3 className="font-bold mb-2">Verifikasi Cepat</h3>
                <p className="text-sm text-[var(--text-secondary)]">Proses verifikasi dalam 24 jam</p>
              </div>
              
              <div className="neon-card text-center">
                <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <div className="icon-wallet text-2xl text-blue-400"></div>
                </div>
                <h3 className="font-bold mb-2">Saldo Realtime</h3>
                <p className="text-sm text-[var(--text-secondary)]">Terima pembayaran instant</p>
              </div>
              
              <div className="neon-card text-center">
                <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <div className="icon-trending-up text-2xl text-purple-400"></div>
                </div>
                <h3 className="font-bold mb-2">Withdraw Mudah</h3>
                <p className="text-sm text-[var(--text-secondary)]">Cairkan kapan saja ke DANA</p>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    );
  } catch (error) {
    console.error('RegisterSellerApp error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<RegisterSellerApp />);