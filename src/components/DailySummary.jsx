import { useState, useEffect } from 'react';
import { blackoutsApi } from '../entities/blackouts/api.js';
import {color} from "chart.js/helpers";

function DailySummary() {
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDailySummary = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await blackoutsApi.getSummary();
                setSummary(data);
            } catch (err) {
                console.error('Failed to fetch daily summary:', err);
                setError('Не удалось загрузить данные');
            } finally {
                setLoading(false);
            }
        };

        fetchDailySummary();
    }, []);

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('ru-RU', { 
            day: 'numeric', 
            month: 'long' 
        });
    };

    if (loading) {
        return (
            <div className="lg:w-80 bg-white rounded-lg border border-gray-200 p-4">
                <div className="animate-pulse">
                    <div className="h-6 bg-gray-300 rounded mb-4"></div>
                    <div className="space-y-3">
                        <div className="h-4 bg-gray-300 rounded"></div>
                        <div className="h-4 bg-gray-300 rounded"></div>
                        <div className="h-4 bg-gray-300 rounded"></div>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="lg:w-80 bg-white rounded-lg border border-gray-200 p-4">
                <div className="text-red-500 text-sm">{error}</div>
            </div>
        );
    }

    return (
        <div className="lg:w-80 bg-white rounded-lg border border-gray-200 p-4">
            <h3 className="font-bold text-lg mb-4">
                {summary?.date ? formatDate(summary.date) : 'Текущий день'}
            </h3>
            
            <div className="space-y-4">
                <div>
                    <div className="text-sm text-gray-600 mb-1">Всего отключений</div>
                    <div className="text-2xl font-bold text-gray-900">
                        {summary?.total_blackouts || 0}
                    </div>
                </div>
                
                <div>
                    <div className="text-sm text-gray-600 mb-1">Затронуто домов</div>
                    <div className="text-2xl font-bold text-gray-900">
                        {summary?.total_affected_buildings || 0}
                    </div>
                </div>

                <div className="border-t pt-4">
                    <div className="text-sm font-medium text-gray-700 mb-3">По типам отключений:</div>
                    <div className="space-y-2">
                        {summary?.blackouts_by_type?.cold_water > 0 && (
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-[#3D95D2] rounded-full"></div>
                                    <span className="text-sm">Холодная вода</span>
                                </div>
                                <span className="text-sm font-medium">{summary.blackouts_by_type.cold_water}</span>
                            </div>
                        )}
                        {summary?.blackouts_by_type?.hot_water > 0 && (
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-[#D23C3C] rounded-full"></div>
                                    <span className="text-sm">Горячая вода</span>
                                </div>
                                <span className="text-sm font-medium">{summary.blackouts_by_type.hot_water}</span>
                            </div>
                        )}
                        
                        {summary?.blackouts_by_type?.electricity > 0 && (
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-[#F3C667] rounded-full"></div>
                                    <span className="text-sm">Электричество</span>
                                </div>
                                <span className="text-sm font-medium">{summary.blackouts_by_type.electricity}</span>
                            </div>
                        )}
                        
                        {summary?.blackouts_by_type?.heat > 0 && (
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-[#F17E49] rounded-full"></div>
                                    <span className="text-sm">Отопление</span>
                                </div>
                                <span className="text-sm font-medium">{summary.blackouts_by_type.heat}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DailySummary;