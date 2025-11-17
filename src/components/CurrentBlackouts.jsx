import { useState, useEffect } from 'react';
import { blackoutsApi } from '../entities/blackouts/api.js';
import cold from '/src/assets/cold_water.svg';
import hot from '/src/assets/hot_water.svg';
import elec from '/src/assets/electricity.svg';
import heat from '/src/assets/heat.svg';

const outageTypeMap = {
    cold_water: { icon: cold, text: 'Нет холодной воды', color: '#3D95D2' },
    hot_water: { icon: hot, text: 'Нет горячей воды', color: '#D23C3C' },
    electricity: { icon: elec, text: 'Нет электричества', color: '#F3C667' },
    heat: { icon: heat, text: 'Нет отопления', color: '#F17E49' }
};

const pluralizeHouses = (count) => {
    const lastDigit = count % 10;
    const lastTwoDigits = count % 100;
    
    if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
        return 'домов';
    }
    
    if (lastDigit === 1) {
        return 'дом';
    }
    
    if (lastDigit >= 2 && lastDigit <= 4) {
        return 'дома';
    }
    
    return 'домов';
};

function CurrentBlackouts() {
    const [summary, setSummary] = useState(null);
    const [, setLoading] = useState(true);

    useEffect(() => {
        const fetchSummary = async () => {
            try {
                const data = await blackoutsApi.getSummary();
                setSummary(data);
            } catch (error) {
                console.error('Failed to fetch summary:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchSummary();
    }, []);

    return (
        <div className="h-full flex flex-col">
            <h3 className="font-bold text-lg mb-2 sm:mb-0">Сейчас в городе</h3>
            <div className="flex-1 flex items-center">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3 w-full">
                        {Object.entries(outageTypeMap).map(([type, config]) => {
                            const count = summary?.affected_buildings_by_type?.[type] || 0;
                            return (
                                <div key={type} className="px-3 py-4 bg-[#EEEEEE] rounded-lg">
                                    <img
                                        src={config.icon}
                                        className="h-[40px] w-[40px] flex-shrink-0"
                                    />
                                    <div className="flex flex-col">
                                        <span className="text-[15px]">{config.text}</span>
                                        <div className="flex items-baseline gap-1">
                                            <span 
                                                className="text-3xl font-bold"
                                                style={{ color: config.color }}
                                            >
                                                {count}
                                            </span>
                                            <span className="text-xs">{pluralizeHouses(count)}</span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                </div>
            </div>
        </div>
    );
}
export default CurrentBlackouts;