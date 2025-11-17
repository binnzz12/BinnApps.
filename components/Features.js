function Features() {
  try {
    const features = [
      {
        icon: 'shopping-cart',
        title: 'Jual & Beli Mudah',
        description: 'Tambahkan aplikasi premium Anda sendiri dan mulai berjualan dalam hitungan menit'
      },
      {
        icon: 'smartphone',
        title: 'Pembayaran DANA Realtime',
        description: 'Sistem pembayaran otomatis melalui DANA dengan verifikasi instant'
      },
      {
        icon: 'wallet',
        title: 'BinnWallet Digital',
        description: 'Kelola saldo Anda dengan dompet digital internal yang aman dan realtime'
      },
      {
        icon: 'trending-up',
        title: 'Grafik Pendapatan',
        description: 'Pantau penghasilan Anda dengan dashboard analytics lengkap'
      },
      {
        icon: 'banknote',
        title: 'Withdraw Instant',
        description: 'Tarik saldo ke DANA atau rekening bank kapan saja dengan proses cepat'
      },
      {
        icon: 'shield-check',
        title: 'Keamanan Terjamin',
        description: 'Semua transaksi dienkripsi dan data tersimpan dengan aman'
      }
    ];

    return (
      <section className="py-20" data-name="features" data-file="components/Features.js">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Kenapa Pilih BinnApps?</h2>
            <p className="text-[var(--text-secondary)] text-lg">Platform marketplace digital paling lengkap dengan sistem keuangan modern</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="neon-card text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-[var(--secondary-color)]/20 to-[var(--accent-color)]/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <div className={`icon-${feature.icon} text-3xl text-[var(--secondary-color)]`}></div>
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-[var(--text-secondary)]">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Features component error:', error);
    return null;
  }
}