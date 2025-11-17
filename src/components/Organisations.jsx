import { useState, useEffect } from 'react';
import { organizationsApi } from '../entities/organizations/api.js';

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

function Organisations() {
    const [organizations, setOrganizations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchOrganizations = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await organizationsApi.getList(6);
                setOrganizations(Array.isArray(data) ? data : []);
            } catch (err) {
                console.error('Failed to fetch organizations:', err);
                setError('Не удалось загрузить организации');
            } finally {
                setLoading(false);
            }
        };

        fetchOrganizations();
    }, []);

    if (loading) {
        return (
            <div>
                <h3 className="font-bold mb-2">Организации</h3>
                <div className="flex-1 flex-col space-y-3">
                    {[...Array(6)].map((_, index) => (
                        <div key={index} className="flex items-center font-medium">
                            <div className="h-4 bg-gray-300 rounded flex-1 animate-pulse"></div>
                            <div className="h-3 bg-gray-300 rounded w-16 ml-4 animate-pulse"></div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div>
                <h3 className="font-bold mb-2">Организации</h3>
                <div className="text-red-500 text-sm">{error}</div>
            </div>
        );
    }

    return (
        <div>
            <h3 className="font-bold mb-2">Организации</h3>
            <div className="flex-1 flex-col">
                {Array.isArray(organizations) && organizations.map((org, index) => (
                    <div key={index} className="flex items-center font-medium mb-3">
                        <a 
                            href={`/api/v1/organizations/${encodeURIComponent(org.name)}`}
                            className="text-[13px] truncate flex-1 hover:text-blue-600 hover:underline cursor-pointer transition-colors" 
                            title={org.name}
                        >
                            {org.name}
                        </a>
                        <span className="text-[10px] text-gray-500 whitespace-nowrap ml-4">
                            {pluralizeHouses(org.problems_count || 0)}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Organisations;