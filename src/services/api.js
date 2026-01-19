import axios from 'axios';

// Crypto API (CoinGecko - Free Tier)
const cryptoApi = axios.create({
    baseURL: 'https://api.coingecko.com/api/v3',
    timeout: 10000,
});

export const getCryptoPrices = async (ids = ['bitcoin', 'ethereum', 'solana', 'cardano', 'ripple']) => {
    try {
        const response = await cryptoApi.get('/simple/price', {
            params: {
                ids: ids.join(','),
                vs_currencies: 'usd',
                include_24hr_change: true,
                include_last_updated_at: true,
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching crypto data:', error);
        return {};
    }
};

export const getCryptoHistory = async (id, days = 1) => {
    try {
        const response = await cryptoApi.get(`/coins/${id}/market_chart`, {
            params: {
                vs_currency: 'usd',
                days: days
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching crypto history:', error);
        return { prices: [] };
    }
}


// Mock Stock API (Real-time stock APIs are usually paid/rate-limited)
export const getStockPrices = async () => {
    // Simulating API call delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Mock data with slight random fluctuation
    const randomFluctuation = (base) => base + (Math.random() * 2 - 1) * (base * 0.01);

    return [
        { id: 'AAPL', name: 'Apple Inc.', price: randomFluctuation(185.50), change: 1.25, type: 'stock' },
        { id: 'TSLA', name: 'Tesla, Inc.', price: randomFluctuation(240.20), change: -2.30, type: 'stock' },
        { id: 'GOOGL', name: 'Alphabet Inc.', price: randomFluctuation(140.80), change: 0.50, type: 'stock' },
        { id: 'NVDA', name: 'NVIDIA Corp.', price: randomFluctuation(650.00), change: 3.40, type: 'stock' },
        { id: 'AMZN', name: 'Amazon.com', price: randomFluctuation(155.30), change: -0.80, type: 'stock' },
    ];
};
