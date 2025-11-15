import React, { useEffect, useState } from "react";
import { TrendingUp, TrendingDown, DollarSign, Plus, X, ExternalLink, Wallet, CreditCard, BarChart3, ArrowUpRight, ArrowDownRight, Trash2 } from "lucide-react";

const generateMockData = () => ({
  prices: {
    AAPL: { symbol: "AAPL", price: 178.32, change: 2.45, changePercent: 1.39 },
    TSLA: { symbol: "TSLA", price: 242.18, change: -3.12, changePercent: -1.27 },
    MSFT: { symbol: "MSFT", price: 378.91, change: 5.23, changePercent: 1.40 },
    GOOGL: { symbol: "GOOGL", price: 141.80, change: 1.15, changePercent: 0.82 }
  },
  portfolio: {
    stockList: [
      { symbol: "AAPL", qty: 10, avgPrice: 170, market: 178.32, marketValue: 1783.20, unrealized: 83.20 },
      { symbol: "TSLA", qty: 5, avgPrice: 250, market: 242.18, marketValue: 1210.90, unrealized: -39.10 }
    ],
    assets: [
      { id: "1", name: "Checking Account", type: "bank", value: 12345.68 },
      { id: "2", name: "Savings Account", type: "bank", value: 25000.00 },
      { id: "3", name: "Gold Holdings", type: "gold", value: 8420.00 },
      { id: "4", name: "Real Estate", type: "property", value: 350000.00 }
    ],
    transactions: [
      { id: "1", type: "expense", amount: 125.50, category: "Groceries", date: Date.now() - 86400000 },
      { id: "2", type: "income", amount: 5000, category: "Salary", date: Date.now() - 172800000 },
      { id: "3", type: "expense", amount: 45.20, category: "Dining", date: Date.now() - 259200000 }
    ],
    netWorth: 398594.78,
    stocksTotal: 2994.10,
    assetsTotal: 395850.68,
    liabilities: 0
  }
});

export default function App() {
  const [data, setData] = useState(generateMockData());
  const [activeTab, setActiveTab] = useState("overview");
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [showAssetModal, setShowAssetModal] = useState(false);
  const [showTransactionModal, setShowTransactionModal] = useState(false);
  const [links, setLinks] = useState([
    { id: "1", name: "Bank of America", url: "https://bankofamerica.com", icon: "🏦" },
    { id: "2", name: "Robinhood", url: "https://robinhood.com", icon: "📈" },
    { id: "3", name: "PayPal", url: "https://paypal.com", icon: "💳" }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => ({
        ...prev,
        prices: Object.fromEntries(
          Object.entries(prev.prices).map(([key, stock]) => [
            key,
            {
              ...stock,
              price: +(stock.price + (Math.random() - 0.5) * 2).toFixed(2),
              change: +((Math.random() - 0.5) * 5).toFixed(2),
              changePercent: +((Math.random() - 0.5) * 2).toFixed(2)
            }
          ])
        )
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const deleteLink = (id) => {
    setLinks(links.filter(l => l.id !== id));
  };

  return (
    <div style={styles.app}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Financial Dashboard</h1>
          <p style={styles.subtitle}>Complete overview of your wealth and investments</p>
        </div>
        <div style={styles.headerStats}>
          <div style={styles.statCard}>
            <DollarSign size={20} color="white" />
            <div>
              <div style={styles.statLabel}>Net Worth</div>
              <div style={styles.statValue}>${data.portfolio.netWorth.toLocaleString()}</div>
            </div>
          </div>
        </div>
      </div>

      <div style={styles.linksSection}>
        <div style={styles.sectionHeader}>
          <h3 style={styles.sectionTitle}>Quick Access</h3>
          <button onClick={() => setShowLinkModal(true)} style={styles.btnSecondary}>
            <Plus size={16} /> Add Link
          </button>
        </div>
        <div style={styles.linksGrid}>
          {links.map(link => (
            <div key={link.id} style={styles.linkCard}>
              <a href={link.url} target="_blank" rel="noopener noreferrer" style={styles.linkContent}>
                <span style={styles.linkIcon}>{link.icon}</span>
                <span style={styles.linkName}>{link.name}</span>
                <ExternalLink size={14} color="#667eea" />
              </a>
              <button onClick={() => deleteLink(link.id)} style={styles.deleteLinkBtn}>
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.stocksTicker}>
        {Object.values(data.prices).map(stock => (
          <div key={stock.symbol} style={styles.stockCard}>
            <div style={styles.stockHeader}>
              <span style={styles.stockSymbol}>{stock.symbol}</span>
              {stock.changePercent >= 0 ? 
                <TrendingUp size={16} color="#10b981" /> : 
                <TrendingDown size={16} color="#ef4444" />
              }
            </div>
            <div style={styles.stockPrice}>${stock.price.toFixed(2)}</div>
            <div style={{...styles.stockChange, color: stock.changePercent >= 0 ? '#10b981' : '#ef4444'}}>
              {stock.changePercent >= 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
            </div>
          </div>
        ))}
      </div>

      <div style={styles.tabs}>
        <button style={{...styles.tab, ...(activeTab === "overview" ? styles.tabActive : {})}} onClick={() => setActiveTab("overview")}>
          <BarChart3 size={16} /> Overview
        </button>
        <button style={{...styles.tab, ...(activeTab === "assets" ? styles.tabActive : {})}} onClick={() => setActiveTab("assets")}>
          <Wallet size={16} /> Assets
        </button>
        <button style={{...styles.tab, ...(activeTab === "transactions" ? styles.tabActive : {})}} onClick={() => setActiveTab("transactions")}>
          <CreditCard size={16} /> Transactions
        </button>
      </div>

      {activeTab === "overview" && (
        <div style={styles.contentGrid}>
          <div style={{...styles.card, ...styles.cardLarge}}>
            <h3 style={styles.cardTitle}>Portfolio Breakdown</h3>
            <div style={styles.breakdownStats}>
              <div>
                <div style={{...styles.breakdownBar, width: `${(data.portfolio.assetsTotal / data.portfolio.netWorth) * 100}%`}}></div>
                <div style={styles.breakdownDetails}>
                  <span>Assets</span>
                  <span style={styles.breakdownValue}>${data.portfolio.assetsTotal.toLocaleString()}</span>
                </div>
              </div>
              <div>
                <div style={{...styles.breakdownBar, ...styles.breakdownBarStocks, width: `${(data.portfolio.stocksTotal / data.portfolio.netWorth) * 100}%`}}></div>
                <div style={styles.breakdownDetails}>
                  <span>Stocks</span>
                  <span style={styles.breakdownValue}>${data.portfolio.stocksTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <h4 style={styles.cardSubtitle}>Stock Holdings</h4>
            {data.portfolio.stockList.map(stock => (
              <div key={stock.symbol} style={styles.holdingItem}>
                <div>
                  <div style={styles.holdingSymbol}>{stock.symbol}</div>
                  <div style={styles.holdingQty}>{stock.qty} shares @ ${stock.avgPrice}</div>
                </div>
                <div style={styles.holdingRight}>
                  <div style={styles.holdingValue}>${stock.marketValue.toLocaleString()}</div>
                  <div style={{...styles.holdingUnrealized, color: stock.unrealized >= 0 ? '#10b981' : '#ef4444'}}>
                    {stock.unrealized >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                    ${Math.abs(stock.unrealized).toFixed(2)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Recent Activity</h3>
            {data.portfolio.transactions.slice(0, 5).map(txn => (
              <div key={txn.id} style={styles.activityItem}>
                <div style={{...styles.activityIcon, background: txn.type === 'income' ? '#d1fae5' : '#fee2e2', color: txn.type === 'income' ? '#10b981' : '#ef4444'}}>
                  {txn.type === "income" ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                </div>
                <div style={{flex: 1}}>
                  <div style={styles.activityCategory}>{txn.category}</div>
                  <div style={styles.activityDate}>{new Date(txn.date).toLocaleDateString()}</div>
                </div>
                <div style={{...styles.activityAmount, color: txn.type === 'income' ? '#10b981' : '#ef4444'}}>
                  {txn.type === "income" ? "+" : "-"}${txn.amount.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "assets" && (
        <div style={styles.card}>
          <div style={styles.sectionHeader}>
            <h3 style={styles.cardTitle}>Assets Portfolio</h3>
            <button onClick={() => setShowAssetModal(true)} style={styles.btnPrimary}>
              <Plus size={16} /> Add Asset
            </button>
          </div>
          <div style={styles.assetsGrid}>
            {data.portfolio.assets.map(asset => (
              <div key={asset.id} style={styles.assetCard}>
                <div style={styles.assetHeader}>
                  <div style={styles.assetType}>{asset.type}</div>
                  <button style={styles.iconBtn} onClick={() => {
                    setData(prev => ({
                      ...prev,
                      portfolio: {...prev.portfolio, assets: prev.portfolio.assets.filter(a => a.id !== asset.id)}
                    }));
                  }}>
                    <Trash2 size={14} />
                  </button>
                </div>
                <div style={styles.assetName}>{asset.name}</div>
                <div style={styles.assetValue}>${asset.value.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "transactions" && (
        <div style={styles.card}>
          <div style={styles.sectionHeader}>
            <h3 style={styles.cardTitle}>Transaction History</h3>
            <button onClick={() => setShowTransactionModal(true)} style={styles.btnPrimary}>
              <Plus size={16} /> Add Transaction
            </button>
          </div>
          {data.portfolio.transactions.map(txn => (
            <div key={txn.id} style={styles.transactionRow}>
              <div style={{...styles.transactionType, background: txn.type === 'income' ? '#d1fae5' : '#fee2e2', color: txn.type === 'income' ? '#10b981' : '#ef4444'}}>
                {txn.type === "income" ? <ArrowUpRight size={20} /> : <ArrowDownRight size={20} />}
              </div>
              <div style={{flex: 1}}>
                <div style={styles.transactionCategory}>{txn.category}</div>
                <div style={styles.transactionDate}>{new Date(txn.date).toLocaleDateString()}</div>
              </div>
              <div style={{...styles.transactionAmount, color: txn.type === 'income' ? '#10b981' : '#ef4444'}}>
                {txn.type === "income" ? "+" : "-"}${txn.amount.toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}

      {showLinkModal && (
        <Modal title="Add Financial Link" onClose={() => setShowLinkModal(false)}>
          <LinkForm onAdd={(link) => {
            setLinks([...links, {...link, id: Date.now().toString()}]);
            setShowLinkModal(false);
          }} />
        </Modal>
      )}

      {showAssetModal && (
        <Modal title="Add Asset" onClose={() => setShowAssetModal(false)}>
          <AssetForm onAdd={(asset) => {
            const newAsset = {...asset, id: Date.now().toString(), value: Number(asset.value)};
            setData(prev => ({
              ...prev,
              portfolio: {
                ...prev.portfolio,
                assets: [...prev.portfolio.assets, newAsset],
                assetsTotal: prev.portfolio.assetsTotal + newAsset.value,
                netWorth: prev.portfolio.netWorth + newAsset.value
              }
            }));
            setShowAssetModal(false);
          }} />
        </Modal>
      )}

      {showTransactionModal && (
        <Modal title="Add Transaction" onClose={() => setShowTransactionModal(false)}>
          <TransactionForm onAdd={(txn) => {
            const newTxn = {...txn, id: Date.now().toString(), amount: Number(txn.amount), date: Date.now()};
            setData(prev => ({
              ...prev,
              portfolio: {...prev.portfolio, transactions: [newTxn, ...prev.portfolio.transactions]}
            }));
            setShowTransactionModal(false);
          }} />
        </Modal>
      )}
    </div>
  );
}

const Modal = ({title, onClose, children}) => (
  <div style={styles.modalOverlay} onClick={onClose}>
    <div style={styles.modal} onClick={e => e.stopPropagation()}>
      <div style={styles.modalHeader}>
        <h3 style={styles.modalTitle}>{title}</h3>
        <button onClick={onClose} style={styles.iconBtn}><X size={20} /></button>
      </div>
      <div style={styles.modalBody}>{children}</div>
    </div>
  </div>
);

const LinkForm = ({onAdd}) => {
  const [link, setLink] = useState({name: "", url: "", icon: "🔗"});
  return (
    <>
      <input placeholder="Link Name" value={link.name} onChange={e => setLink({...link, name: e.target.value})} style={styles.input} />
      <input placeholder="URL" value={link.url} onChange={e => setLink({...link, url: e.target.value})} style={styles.input} />
      <input placeholder="Icon" value={link.icon} onChange={e => setLink({...link, icon: e.target.value})} style={styles.input} maxLength={2} />
      <button onClick={() => link.name && link.url && onAdd(link)} style={styles.btnPrimary}>Add Link</button>
    </>
  );
};

const AssetForm = ({onAdd}) => {
  const [asset, setAsset] = useState({name: "", type: "bank", value: ""});
  return (
    <>
      <input placeholder="Asset Name" value={asset.name} onChange={e => setAsset({...asset, name: e.target.value})} style={styles.input} />
      <select value={asset.type} onChange={e => setAsset({...asset, type: e.target.value})} style={styles.input}>
        <option value="bank">Bank Account</option>
        <option value="cash">Cash</option>
        <option value="gold">Gold/Precious Metals</option>
        <option value="property">Real Estate</option>
        <option value="vehicle">Vehicle</option>
        <option value="crypto">Cryptocurrency</option>
        <option value="other">Other</option>
      </select>
      <input placeholder="Value" type="number" value={asset.value} onChange={e => setAsset({...asset, value: e.target.value})} style={styles.input} />
      <button onClick={() => asset.name && asset.value && onAdd(asset)} style={styles.btnPrimary}>Add Asset</button>
    </>
  );
};

const TransactionForm = ({onAdd}) => {
  const [txn, setTxn] = useState({type: "expense", amount: "", category: ""});
  return (
    <>
      <select value={txn.type} onChange={e => setTxn({...txn, type: e.target.value})} style={styles.input}>
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>
      <input placeholder="Amount" type="number" value={txn.amount} onChange={e => setTxn({...txn, amount: e.target.value})} style={styles.input} />
      <input placeholder="Category" value={txn.category} onChange={e => setTxn({...txn, category: e.target.value})} style={styles.input} />
      <button onClick={() => txn.amount && txn.category && onAdd(txn)} style={styles.btnPrimary}>Add Transaction</button>
    </>
  );
};

const styles = {
  app: {minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: 24, fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'},
  header: {display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 16},
  title: {fontSize: 32, fontWeight: 800, color: 'white', marginBottom: 4, margin: 0},
  subtitle: {color: 'rgba(255,255,255,0.8)', fontSize: 14, margin: 0},
  headerStats: {display: 'flex', gap: 16},
  statCard: {background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', padding: '16px 24px', borderRadius: 16, display: 'flex', alignItems: 'center', gap: 12, border: '1px solid rgba(255,255,255,0.2)'},
  statLabel: {color: 'rgba(255,255,255,0.8)', fontSize: 12, marginBottom: 4},
  statValue: {color: 'white', fontSize: 20, fontWeight: 700},
  linksSection: {background: 'white', borderRadius: 20, padding: 24, marginBottom: 24, boxShadow: '0 10px 40px rgba(0,0,0,0.1)'},
  sectionHeader: {display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16},
  sectionTitle: {fontSize: 18, fontWeight: 700, color: '#1a1a1a', margin: 0},
  linksGrid: {display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 12},
  linkCard: {background: '#f8f9fa', border: '2px solid #e9ecef', borderRadius: 12, padding: 16, position: 'relative'},
  linkContent: {display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: '#1a1a1a'},
  linkIcon: {fontSize: 24},
  linkName: {flex: 1, fontWeight: 600, fontSize: 14},
  deleteLinkBtn: {position: 'absolute', top: 8, right: 8, background: '#fee2e2', border: 'none', borderRadius: 6, width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#ef4444'},
  stocksTicker: {display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 24},
  stockCard: {background: 'white', borderRadius: 16, padding: 20, boxShadow: '0 4px 20px rgba(0,0,0,0.08)'},
  stockHeader: {display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12},
  stockSymbol: {fontWeight: 700, fontSize: 16, color: '#1a1a1a'},
  stockPrice: {fontSize: 28, fontWeight: 800, color: '#1a1a1a', marginBottom: 4},
  stockChange: {fontSize: 14, fontWeight: 600},
  tabs: {display: 'flex', gap: 8, marginBottom: 24},
  tab: {background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)', color: 'white', padding: '12px 24px', borderRadius: 12, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8},
  tabActive: {background: 'white', color: '#667eea'},
  contentGrid: {display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24},
  card: {background: 'white', borderRadius: 20, padding: 28, boxShadow: '0 10px 40px rgba(0,0,0,0.1)'},
  cardLarge: {minHeight: 600},
  cardTitle: {fontSize: 20, fontWeight: 700, color: '#1a1a1a', marginBottom: 20, margin: 0},
  cardSubtitle: {fontSize: 16, fontWeight: 600, color: '#666', marginTop: 32, marginBottom: 16},
  breakdownStats: {display: 'flex', flexDirection: 'column', gap: 16},
  breakdownBar: {height: 40, background: 'linear-gradient(90deg, #667eea, #764ba2)', borderRadius: 8},
  breakdownBarStocks: {background: 'linear-gradient(90deg, #10b981, #059669)'},
  breakdownDetails: {display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 14},
  breakdownValue: {fontWeight: 700, color: '#1a1a1a'},
  holdingItem: {display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 16, background: '#f8f9fa', borderRadius: 12, border: '1px solid #e9ecef', marginTop: 12},
  holdingSymbol: {fontWeight: 700, color: '#1a1a1a', marginBottom: 4},
  holdingQty: {fontSize: 13, color: '#666'},
  holdingRight: {textAlign: 'right'},
  holdingValue: {fontWeight: 700, color: '#1a1a1a', marginBottom: 4},
  holdingUnrealized: {fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end'},
  activityItem: {display: 'flex', alignItems: 'center', gap: 12, padding: 12, background: '#f8f9fa', borderRadius: 12, marginTop: 12},
  activityIcon: {width: 36, height: 36, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0},
  activityCategory: {fontWeight: 600, color: '#1a1a1a', marginBottom: 2},
  activityDate: {fontSize: 12, color: '#666'},
  activityAmount: {fontWeight: 700, fontSize: 15},
  assetsGrid: {display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 16},
  assetCard: {background: '#f8f9fa', border: '2px solid #e9ecef', borderRadius: 16, padding: 20},
  assetHeader: {display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12},
  assetType: {fontSize: 12, fontWeight: 600, color: '#667eea', textTransform: 'uppercase'},
  assetName: {fontWeight: 700, fontSize: 16, color: '#1a1a1a', marginBottom: 8},
  assetValue: {fontSize: 24, fontWeight: 800, color: '#1a1a1a'},
  transactionRow: {display: 'flex', alignItems: 'center', gap: 16, padding: 16, background: '#f8f9fa', borderRadius: 12, border: '1px solid #e9ecef', marginTop: 12},
  transactionType: {width: 44, height: 44, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0},
  transactionCategory: {fontWeight: 600, color: '#1a1a1a', marginBottom: 4},
  transactionDate: {fontSize: 13, color: '#666'},
  transactionAmount: {fontSize: 18, fontWeight: 700},
  modalOverlay: {position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20},
  modal: {background: 'white', borderRadius: 20, maxWidth: 500, width: '100%', boxShadow: '0 20px 60px rgba(0,0,0,0.3)'},
  modalHeader: {display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 24, borderBottom: '1px solid #e9ecef'},
  modalTitle: {fontSize: 20, fontWeight: 700, color: '#1a1a1a', margin: 0},
  modalBody: {padding: 24, display: 'flex', flexDirection: 'column', gap: 16},
  input: {width: '100%', padding: '12px 16px', border: '2px solid #e9ecef', borderRadius: 10, fontSize: 15, fontFamily: 'inherit'},
  btnPrimary: {background: 'linear-gradient(135deg, #667eea, #764ba2)', color: 'white', border: 'none', padding: '12px 24px', borderRadius: 10, fontWeight: 600, fontSize: 15, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8},
  btnSecondary: {background: '#f8f9fa', color: '#1a1a1a', border: '2px solid #e9ecef', padding: '10px 20px', borderRadius: 10, fontWeight: 600, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8},
  iconBtn: {background: 'transparent', border: 'none', color: '#666', cursor: 'pointer', padding: 8, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center'}
};