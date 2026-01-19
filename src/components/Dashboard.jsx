import { useState, useEffect } from 'react';
import { getCryptoPrices, getStockPrices } from '../services/api';
import MarketCard from './MarketCard';
import ChartModal from './ChartModal';

const Dashboard = () => {
    const [cryptoData, setCryptoData] = useState([]);
    const [stockData, setStockData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedAsset, setSelectedAsset] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            if (cryptoData.length === 0) setLoading(true);
            try {
                // Fetch Crypto
                const cryptoIds = ['bitcoin', 'ethereum', 'solana', 'ripple', 'cardano', 'pancakeswap-token', 'binancecoin', 'avalanche-2'];
                const cryptoRes = await getCryptoPrices(cryptoIds);

                const formattedCrypto = cryptoIds.map(id => {
                    const data = cryptoRes[id];
                    if (!data) return null;
                    return {
                        id,
                        title: id.charAt(0).toUpperCase() + id.slice(1),
                        symbol: id.substring(0, 3).toUpperCase(),
                        price: data.usd,
                        change: data.usd_24h_change,
                        type: 'crypto'
                    };
                }).filter(item => item !== null);

                setCryptoData(formattedCrypto);

                // Fetch Stocks
                const stocks = await getStockPrices();
                setStockData(stocks);

            } catch (error) {
                console.error("Failed to load market data", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
        const interval = setInterval(fetchData, 30000);
        return () => clearInterval(interval);
    }, []);

    if (loading && cryptoData.length === 0) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent-primary"></div>
            </div>
        );
    }

    return (
        <div className="space-y-12 animate-fadeIn pb-12">
            {/* Crypto Section */}
            <section>
                <div className="flex items-center gap-4 mb-6">
                    <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent-primary to-accent-secondary">Crypto Assets</h2>
                    <div className="h-px flex-1 bg-white/10"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {cryptoData.map(coin => (
                        <MarketCard
                            key={coin.id}
                            title={coin.title}
                            symbol={coin.symbol}
                            price={coin.price}
                            change={coin.change}
                            type="crypto"
                            onClick={() => setSelectedAsset(coin)}
                        />
                    ))}
                </div>
            </section>

            {/* Stock Section */}
            <section>
                <div className="flex items-center gap-4 mb-6">
                    <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent-primary to-accent-secondary">Top Stocks</h2>
                    <div className="h-px flex-1 bg-white/10"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {stockData.map(stock => (
                        <MarketCard
                            key={stock.id}
                            title={stock.name}
                            symbol={stock.id}
                            price={stock.price}
                            change={stock.change}
                            type="stock"
                            onClick={() => setSelectedAsset(stock)}
                        />
                    ))}
                </div>
            </section>

            {/* Detail Modal */}
            {selectedAsset && (
                <ChartModal
                    asset={selectedAsset}
                    onClose={() => setSelectedAsset(null)}
                />
            )}
        </div>
    );
};

export default Dashboard;
