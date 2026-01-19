import { FaArrowUp, FaArrowDown, FaChartLine } from 'react-icons/fa';

const MarketCard = ({ title, symbol, price, change, type = 'crypto', onClick }) => {
    const isPositive = change >= 0;

    return (
        <div
            className="group relative overflow-hidden rounded-xl bg-bg-card backdrop-blur-md border border-white/5 p-6 transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 hover:shadow-2xl hover:shadow-accent-primary/20 cursor-pointer"
            onClick={onClick}
        >
            {/* Background Gradient Blob */}
            <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-accent-primary/10 blur-3xl group-hover:bg-accent-primary/20 transition-all duration-500" />
            <div className="absolute -bottom-12 -left-12 h-32 w-32 rounded-full bg-accent-tertiary/10 blur-3xl group-hover:bg-accent-tertiary/20 transition-all duration-500" />

            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-10 transition-opacity duration-500 transform translate-x-4 group-hover:translate-x-0">
                <FaChartLine size={100} />
            </div>

            <div className="relative z-10 flex flex-col h-full justify-between">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border border-white/10 ${type === 'crypto' ? 'text-accent-primary bg-accent-primary/5' : 'text-accent-secondary bg-accent-secondary/5'}`}>
                                {type}
                            </span>
                        </div>
                        <h3 className="text-xl font-bold text-text-primary group-hover:text-accent-primary transition-colors">{title}</h3>
                        <p className="text-text-secondary text-xs">{symbol.toUpperCase()}</p>
                    </div>

                    <div className={`flex items-center gap-1 text-sm font-bold px-2 py-1 rounded-lg backdrop-blur-sm ${isPositive ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                        {isPositive ? <FaArrowUp size={10} /> : <FaArrowDown size={10} />}
                        <span>{Math.abs(change).toFixed(2)}%</span>
                    </div>
                </div>

                <div>
                    <p className="text-3xl font-bold tracking-tight text-white mb-1">
                        ${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                    <div className="h-1 w-12 bg-gray-700 rounded-full overflow-hidden">
                        <div className={`h-full ${isPositive ? 'bg-green-400' : 'bg-red-400'} w-1/2`} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MarketCard;
