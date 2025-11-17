function ProductCard({ name, price, duration, icon, popular, onBuy }) {
  try {
    return (
      <div className="neon-card hover:scale-105 transition-transform cursor-pointer relative" data-name="product-card" data-file="components/ProductCard.js">
        {popular && (
          <div className="absolute -top-3 -right-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-xs font-bold px-3 py-1 rounded-full">
            POPULER
          </div>
        )}
        <div className="flex items-center mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-[var(--primary-color)]/20 to-[var(--secondary-color)]/20 rounded-xl flex items-center justify-center">
            <div className={`icon-${icon} text-3xl text-[var(--primary-color)]`}></div>
          </div>
        </div>
        <h3 className="text-xl font-bold mb-2">{name}</h3>
        <p className="text-[var(--text-secondary)] text-sm mb-4">{duration}</p>
        <div className="flex items-baseline justify-between mb-4">
          <div>
            <span className="text-3xl font-bold text-[var(--primary-color)]">Rp {price.toLocaleString()}</span>
          </div>
        </div>
        <button onClick={() => onBuy && onBuy({ name, price, duration, icon })} className="w-full btn-primary">
          Beli Sekarang
        </button>
      </div>
    );
  } catch (error) {
    console.error('ProductCard component error:', error);
    return null;
  }
}
