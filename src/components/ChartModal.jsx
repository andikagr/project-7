import { useEffect, useState } from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { FaTimes } from 'react-icons/fa';
import { getCryptoHistory } from '../services/api';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const ChartModal = ({ asset, onClose }) => {
    const [chartData, setChartData] = useState(null);

    useEffect(() => {
        const fetchHistory = async () => {
            setChartData(null); // Reset on asset change

            if (asset.type === 'crypto') {
                const data = await getCryptoHistory(asset.id);
                if (data && data.prices) {
                    const labels = data.prices.map(price => {
                        const date = new Date(price[0]);
                        return date.getHours() + ':' + String(date.getMinutes()).padStart(2, '0');
                    });
                    const prices = data.prices.map(price => price[1]);

                    setChartData({
                        labels,
                        datasets: [
                            {
                                label: 'Price (USD)',
                                data: prices,
                                borderColor: '#00E5FF',
                                backgroundColor: (context) => {
                                    const ctx = context.chart.ctx;
                                    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
                                    gradient.addColorStop(0, 'rgba(0, 229, 255, 0.4)');
                                    gradient.addColorStop(1, 'rgba(0, 229, 255, 0.0)');
                                    return gradient;
                                },
                                fill: true,
                                tension: 0.4,
                            },
                        ],
                    });
                }
            } else {
                // Mock data for stocks
                const labels = Array.from({ length: 24 }, (_, i) => `${i}:00`);
                const basePrice = asset.price;
                const prices = labels.map(() => basePrice + (Math.random() * 10 - 5));

                setChartData({
                    labels,
                    datasets: [
                        {
                            label: 'Price (USD)',
                            data: prices,
                            borderColor: '#00E5FF',
                            backgroundColor: 'rgba(0, 229, 255, 0.1)',
                            fill: true,
                            tension: 0.4,
                        },
                    ],
                });
            }
        };

        fetchHistory();
    }, [asset]);

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
            },
            title: {
                display: false,
            },
        },
        scales: {
            x: {
                grid: {
                    color: 'rgba(255, 255, 255, 0.05)'
                },
                ticks: {
                    color: '#94A3B8'
                }
            },
            y: {
                grid: {
                    color: 'rgba(255, 255, 255, 0.05)'
                },
                ticks: {
                    color: '#94A3B8'
                }
            }
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn" onClick={onClose}>
            <div
                className="w-full max-w-4xl p-8 relative rounded-2xl bg-bg-card backdrop-blur-xl border border-white/10 shadow-2xl animate-fadeIn"
                onClick={e => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 text-text-secondary hover:text-white transition-colors bg-white/5 p-2 rounded-full hover:bg-white/10"
                >
                    <FaTimes size={20} />
                </button>

                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                        {asset.title}
                        <span className="text-xs font-bold font-mono text-accent-primary px-2 py-1 bg-accent-primary/10 rounded border border-accent-primary/20">
                            {asset.symbol.toUpperCase()}
                        </span>
                    </h2>
                    <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent-primary to-accent-secondary mt-2">
                        ${asset.price.toLocaleString()}
                    </p>
                </div>

                <div className="h-[400px] w-full bg-black/20 rounded-xl p-4 border border-white/5">
                    {chartData ? <Line options={options} data={chartData} /> : (
                        <div className="h-full flex items-center justify-center flex-col gap-4">
                            <div className="w-12 h-12 border-4 border-accent-primary border-t-transparent rounded-full animate-spin"></div>
                            <p className="text-text-secondary animate-pulse">Loading Market Data...</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ChartModal;
