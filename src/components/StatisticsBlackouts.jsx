import {useState, useEffect} from 'react';
import {Bar} from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import {blackoutsApi} from '../entities/blackouts/api.js';
import {formatDate, formatDateTime} from '../shared/lib/api.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

// Функция для склонения слова "дом"
const pluralizeHouses = (count) => {
    const lastDigit = count % 10;
    const lastTwoDigits = count % 100;

    if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
        return `${count} домов`;
    }

    if (lastDigit === 1) {
        return `${count} дом`;
    }

    if (lastDigit >= 2 && lastDigit <= 4) {
        return `${count} дома`;
    }

    return `${count} домов`;
};

function StatisticsBlackouts() {
    const [timeRange, setTimeRange] = useState('30 дней');
    const [chartData, setChartData] = useState(null);
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMonitoringData = async () => {
            try {
                setLoading(true);
                setError(null);

                const endDate = new Date();
                const startDate = new Date();

                if (timeRange === '30 дней') {
                    startDate.setDate(endDate.getDate() - 30);
                } else if (timeRange === '24 часа') {
                    startDate.setHours(endDate.getHours() - 24);
                } else if (timeRange === '60 минут') {
                    startDate.setMinutes(endDate.getMinutes() - 60);
                }

                const granularity = timeRange === '60 минут' ? 'minute' :
                    timeRange === '24 часа' ? 'hour' : 'day';

                // Используем точное время для часов и минут, только дату для дней
                const startParam = timeRange === '30 дней' ? formatDate(startDate) : formatDateTime(startDate);
                const endParam = timeRange === '30 дней' ? formatDate(endDate) : formatDateTime(endDate);

                const data = await blackoutsApi.getMonitoring(
                    startParam,
                    endParam,
                    granularity
                );

                processChartData(data);
                setSummary(data.summary);
            } catch (err) {
                console.error('Failed to fetch monitoring data:', err);
                setError('Не удалось загрузить данные мониторинга');
            } finally {
                setLoading(false);
            }
        };

        fetchMonitoringData();
    }, [timeRange]);

    const processChartData = (data) => {
        if (!data?.time_series) {
            setChartData(null);
            return;
        }

        const dates = data.time_series.map(item => {
            const date = new Date(item.timestamp);

            if (timeRange === '60 минут') {
                // Для минут показываем часы:минуты
                return date.toLocaleTimeString('ru-RU', {
                    hour: '2-digit',
                    minute: '2-digit'
                });
            } else if (timeRange === '24 часа') {
                // Для часов показываем часы или дату + часы
                return date.toLocaleTimeString('ru-RU', {
                    hour: '2-digit',
                    minute: '2-digit'
                });
            } else {
                // Для дней показываем дату
                return date.toLocaleDateString('ru-RU', {
                    day: '2-digit',
                    month: '2-digit'
                });
            }
        });

        const coldWaterData = data.time_series.map(item => item.data.cold_water || 0);
        const electricityData = data.time_series.map(item => item.data.electricity || 0);
        const hotWaterData = data.time_series.map(item => item.data.hot_water || 0);
        const heatData = data.time_series.map(item => item.data.heat || 0);

        setChartData({
            labels: dates,
            datasets: [
                {
                    label: 'Холодная вода',
                    data: coldWaterData,
                    backgroundColor: '#3D95D2',
                    borderColor: '#3D95D2',
                    borderWidth: 0,
                },
                {
                    label: 'Горячая вода',
                    data: hotWaterData,
                    backgroundColor: '#D23C3C',
                    borderColor: '#D23C3C',
                    borderWidth: 0,
                },
                {
                    label: 'Электричество',
                    data: electricityData,
                    backgroundColor: '#F3C667',
                    borderColor: '#F3C667',
                    borderWidth: 0,
                },
                {
                    label: 'Отопление',
                    data: heatData,
                    backgroundColor: '#F17E49',
                    borderColor: '#F17E49',
                    borderWidth: 0,
                }
            ]
        });
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                stacked: true,
                grid: {
                    display: false,
                },
                ticks: {
                    maxRotation: 45,
                    minRotation: 0,
                    maxTicksLimit: 10,
                    font: {
                        size: 11
                    }
                }
            },
            y: {
                stacked: true,
                beginAtZero: true,
                grid: {
                    color: '#f3f4f6',
                },
                ticks: {
                    callback: function (value) {
                        return value;
                    }
                }
            }
        },
        plugins: {
            legend: {
                display: true,
                position: 'bottom',
                labels: {
                    usePointStyle: true,
                    pointStyle: 'circle',
                    padding: 15,
                    font: {
                        size: 12
                    }
                }
            },
            tooltip: {
                callbacks: {
                    label: function (context) {
                        return `${context.dataset.label}: ${context.parsed.y}`;
                    }
                }
            }
        },
        interaction: {
            intersect: false,
            mode: 'index',
        }
    };

    const timeRanges = ['30 дней', '24 часа', '60 минут'];

    return (
        <div className="mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                <h3 className="font-bold text-lg mb-2 sm:mb-0">Мониторинг аварийных отключений</h3>
                <a href="#" className="text-blue-600 text-sm hover:underline">Подробнее</a>
            </div>

            {/* Переключатели временных периодов */}
            <div className="flex gap-2 mb-4">
                {timeRanges.map((range) => (
                    <button
                        key={range}
                        onClick={() => setTimeRange(range)}
                        className={`px-3 py-1 text-sm rounded-md transition-colors ${
                            timeRange === range
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                    >
                        {range}
                    </button>
                ))}
            </div>

            {/* Диаграмма */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="h-64 sm:h-80">
                    {loading ? (
                        <div className="flex items-center justify-center h-full">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                        </div>
                    ) : error ? (
                        <div className="flex items-center justify-center h-full text-red-500">
                            {error}
                        </div>
                    ) : chartData ? (
                        <Bar data={chartData} options={chartOptions}/>
                    ) : (
                        <div className="flex items-center justify-center h-full text-gray-500">
                            Нет данных для отображения
                        </div>
                    )}
                </div>
            </div>

            {summary && (
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-4 gap-4">
                    <div className="bg-[#EEEEEE] rounded-lg p-3">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-[#3D95D2] rounded-full"></div>
                            <span className="text-sm font-medium">Холодная вода</span>
                        </div>
                        <div className="text-lg font-bold text-[#3D95D2] mt-1">
                            {pluralizeHouses(summary.blackouts_by_type?.cold_water || 0)}
                        </div>
                    </div>
                    <div className="bg-[#EEEEEE] rounded-lg p-3">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-[#D23C3C] rounded-full"></div>
                            <span className="text-sm font-medium">Горячая вода</span>
                        </div>
                        <div className="text-lg font-bold text-[#D23C3C] mt-1">
                            {pluralizeHouses(summary.blackouts_by_type?.hot_water || 0)}
                        </div>
                    </div>
                    <div className="bg-[#EEEEEE] rounded-lg p-3">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3  bg-[#F3C667] rounded-full"></div>
                            <span className="text-sm font-medium">Электричество</span>
                        </div>
                        <div className="text-lg font-bold  text-[#F3C667] mt-1">
                            {pluralizeHouses(summary.blackouts_by_type?.electricity || 0)}
                        </div>
                    </div>
                    <div className="bg-[#EEEEEE] rounded-lg p-3">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-[#F17E49] rounded-full"></div>
                            <span className="text-sm font-medium">Отопление</span>
                        </div>
                        <div className="text-lg font-bold text-[#F17E49] mt-1">
                            {pluralizeHouses(summary.blackouts_by_type?.heat || 0)}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default StatisticsBlackouts;