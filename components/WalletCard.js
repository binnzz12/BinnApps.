function WalletCard({ onWithdraw }) {
  try {
    const balance = 2450000;

    return (
      <div className="neon-card" data-name="wallet-card" data-file="components/WalletCard.js">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="icon-wallet text-2xl text-[var(--primary-color)]"></div>
            <span className="text-sm text-[var(--text-secondary)]">BinnWallet</span>
          </div>
          <button onClick={onWithdraw} className="text-sm text-[var(--primary-color)] hover:text-[var(--secondary-color)]">
            Tarik Saldo
          </button>
        </div>
        <div className="text-3xl font-bold mb-2">Rp {balance.toLocaleString()}</div>
        <div className="text-sm text-green-500">+Rp 350.000 hari ini</div>
        <div className="mt-4 pt-4 border-t border-purple-500/30">
          <button onClick={onWithdraw} className="w-full btn-primary">
            Withdraw Sekarang
          </button>
        </div>
      </div>
    );
  } catch (error) {
    console.error('WalletCard component error:', error);
    return null;
  }
}