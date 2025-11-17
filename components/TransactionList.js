function TransactionList() {
  try {
    const transactions = [
      { id: '001', product: 'Netflix Premium', amount: 45000, date: '2025-11-17', status: 'success' },
      { id: '002', product: 'Spotify Premium', amount: 25000, date: '2025-11-17', status: 'success' },
      { id: '003', product: 'YouTube Premium', amount: 35000, date: '2025-11-16', status: 'success' },
      { id: '004', product: 'Canva Pro', amount: 40000, date: '2025-11-16', status: 'pending' },
      { id: '005', product: 'CapCut Pro', amount: 30000, date: '2025-11-15', status: 'success' }
    ];

    return (
      <div className="neon-card" data-name="transaction-list" data-file="components/TransactionList.js">
        <h3 className="text-xl font-bold mb-4">Transaksi Terbaru</h3>
        <div className="space-y-3">
          {transactions.map(tx => (
            <div key={tx.id} className="flex items-center justify-between p-3 bg-[var(--dark-bg)]/30 rounded-lg">
              <div>
                <div className="font-semibold">{tx.product}</div>
                <div className="text-sm text-[var(--text-secondary)]">{tx.date}</div>
              </div>
              <div className="text-right">
                <div className="font-bold text-green-500">+Rp {tx.amount.toLocaleString()}</div>
                <div className={`text-xs ${tx.status === 'success' ? 'text-green-500' : 'text-yellow-500'}`}>
                  {tx.status === 'success' ? 'Sukses' : 'Pending'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  } catch (error) {
    console.error('TransactionList component error:', error);
    return null;
  }
}