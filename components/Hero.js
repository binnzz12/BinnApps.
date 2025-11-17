function Hero() {
  try {
    return (
      <section className="relative overflow-hidden py-20" data-name="hero" data-file="components/Hero.js">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-600/10 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-[var(--primary-color)] via-[var(--secondary-color)] to-[var(--accent-color)] bg-clip-text text-transparent">
              Marketplace Aplikasi Premium Digital
            </h1>
            <p className="text-xl text-[var(--text-secondary)] mb-8">
              Jual & beli aplikasi premium seperti Netflix, Spotify, YouTube Premium dengan sistem pembayaran DANA realtime dan fitur withdraw instant
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="marketplace.html" className="btn-primary text-lg">
                Mulai Belanja
              </a>
              <a href="register-seller.html" className="btn-secondary text-lg">
                Jadi Seller
              </a>
            </div>
            
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-[var(--primary-color)]">500+</div>
                <div className="text-[var(--text-secondary)]">Aplikasi</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[var(--secondary-color)]">10K+</div>
                <div className="text-[var(--text-secondary)]">Pengguna</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[var(--accent-color)]">24/7</div>
                <div className="text-[var(--text-secondary)]">Support</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-500">Instant</div>
                <div className="text-[var(--text-secondary)]">Withdraw</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}