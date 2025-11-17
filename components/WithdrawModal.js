function WithdrawModal({ onClose }) {
  try {
    const [amount, setAmount] = React.useState('');
    const [method, setMethod] = React.useState('dana');
    const [account, setAccount] = React.useState('');

    const handleSubmit = (e) => {
      e.preventDefault();
      alert(`Permintaan withdraw Rp ${parseInt(amount).toLocaleString()} via ${method.toUpperCase()} telah dikirim!`);
      onClose();
    };

    return (
      <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" data-name="withdraw-modal" data-file="components/WithdrawModal.js">
        <div className="neon-card max-w-md w-full">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold">Tarik Saldo</h3>
            <button onClick={onClose} className="text-[var(--text-secondary)] hover:text-white">
              <div className="icon-x text-xl"></div>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm mb-2">Jumlah Withdraw</label>
              <input
                type="number"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Minimum Rp 50.000"
                className="w-full bg-[var(--dark-bg)] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--primary-color)]"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Metode Withdraw</label>
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="w-full bg-[var(--dark-bg)] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--primary-color)]"
              >
                <option value="dana">DANA</option>
                <option value="bank">Transfer Bank</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-2">Nomor {method === 'dana' ? 'DANA' : 'Rekening'}</label>
              <input
                type="text"
                required
                value={account}
                onChange={(e) => setAccount(e.target.value)}
                placeholder={method === 'dana' ? '08xxxxxxxxxx' : 'Nomor rekening'}
                className="w-full bg-[var(--dark-bg)] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--primary-color)]"
              />
            </div>

            <button type="submit" className="w-full btn-primary">
              Ajukan Withdraw
            </button>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error('WithdrawModal component error:', error);
    return null;
  }
}