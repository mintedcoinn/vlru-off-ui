import {useState, useEffect, useCallback, useRef} from 'react';
import {MapContainer, TileLayer, Marker, Popup, Polygon, useMapEvents} from 'react-leaflet';
import L from 'leaflet';
import {blackoutsApi} from '../entities/blackouts/api.js';
import {stabilityApi} from '../entities/stability/api.js';
import 'leaflet/dist/leaflet.css';

// Создаем иконки для разных типов отключений
const createIcon = (color) => {
    return L.divIcon({
        className: 'custom-marker',
        html: `<div style="
            background-color: ${color};
            width: 12px;
            height: 12px;
            border-radius: 50%;
            border: 2px solid white;
            box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        "></div>`,
        iconSize: [16, 16],
        iconAnchor: [8, 8]
    });
};

const getBlackoutIcon = (types) => {
    if (types.includes('electricity')) return createIcon('#F3C667');
    if (types.includes('hot_water')) return createIcon('#D23C3C');
    if (types.includes('cold_water')) return createIcon('#3D95D2');
    if (types.includes('heat')) return createIcon('#F17E49');
    return createIcon('#999999');
};

const getStabilityColor = (level) => {
    switch (level) {
        case 'good':
            return '#6EE7B7';
        case 'medium':
            return '#FCD34D';
        case 'critical':
            return '#FCA5A5';
        default:
            return '#6B7280';
    }
};

const getStabilityLevelText = (level) => {
    switch (level) {
        case 'good':
            return 'Хорошо';
        case 'medium':
            return 'Средне';
        case 'critical':
            return 'Критически';
        default:
            return 'Неизвестно';
    }
};

const useDebounce = (callback, delay) => {
    const timerRef = useRef(null);

    const debouncedCallback = useCallback((...args) => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
        }
        timerRef.current = setTimeout(() => {
            callback(...args);
        }, delay);
    }, [callback, delay]);

    useEffect(() => {
        return () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
            }
        };
    }, []);

    return debouncedCallback;
};

function MapEvents({onBoundsChange}) {
    const map = useMapEvents({
        moveend: () => {
            const bounds = map.getBounds();
            const zoom = map.getZoom();
            onBoundsChange(bounds, zoom);
        },
        zoomend: () => {
            const bounds = map.getBounds();
            const zoom = map.getZoom();
            onBoundsChange(bounds, zoom);
        }
    });
    return null;
}

function MapBlackouts() {
    const [mapMode, setMapMode] = useState('blackouts');
    const [blackoutPoints, setBlackoutPoints] = useState([]);
    const [stabilityData, setStabilityData] = useState([]);

    const loadBlackoutData = useCallback(async (bounds) => {
        try {
            const boundsString = bounds
                ? `${bounds.getSouth()},${bounds.getWest()},${bounds.getNorth()},${bounds.getEast()}`
                : '43.014851626400734,131.7049062314453,43.21606578606881,132.0660817685547';

            const data = await blackoutsApi.getMapData(boundsString);
            setBlackoutPoints(data.points || []);
        } catch (error) {
            console.error('Failed to load blackout data:', error);
        }
    }, []);

    const loadStabilityData = useCallback(async (bounds, zoom = 11) => {
        try {
            const boundsObj = bounds ? {
                northEast: {lat: bounds.getNorth(), lng: bounds.getEast()},
                southWest: {lat: bounds.getSouth(), lng: bounds.getWest()}
            } : {
                northEast: {lat: 43.21606578606881, lng: 132.0660817685547},
                southWest: {lat: 43.014851626400734, lng: 131.7049062314453}
            };

            const data = await stabilityApi.getViewportData(boundsObj, zoom);
            setStabilityData(data.locations || []);
        } catch (error) {
            console.error('Failed to load stability data:', error);
        }
    }, []);

    const loadMapData = useCallback((bounds, zoom) => {
        if (mapMode === 'blackouts') {
            loadBlackoutData(bounds);
        } else {
            loadStabilityData(bounds, zoom);
        }
    }, [mapMode, loadBlackoutData, loadStabilityData]);

    const debouncedLoadMapData = useDebounce(loadMapData, 500);

    const handleBoundsChange = useCallback((bounds, zoom) => {
        debouncedLoadMapData(bounds, zoom);
    }, [debouncedLoadMapData]);

    useEffect(() => {
        loadMapData();
    }, [loadMapData]);

    const vladivostokCenter = [43.115542, 131.885494];

    return (
        <div className="mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                <h3 className="font-bold text-lg mb-2 sm:mb-0">Карта</h3>

                <div className="flex gap-2">
                    <button
                        onClick={() => setMapMode('blackouts')}
                        className={`px-4 py-2 text-sm rounded-md transition-colors ${
                            mapMode === 'blackouts'
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                    >
                        Отключения
                    </button>
                    <button
                        onClick={() => setMapMode('stability')}
                        className={`px-4 py-2 text-sm rounded-md transition-colors ${
                            mapMode === 'stability'
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                    >
                        Оценки надёжности
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="relative">
                    <MapContainer
                        center={vladivostokCenter}
                        zoom={11}
                        style={{height: '400px', width: '100%'}}
                    >
                        <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />

                        <MapEvents onBoundsChange={handleBoundsChange}/>

                        {mapMode === 'blackouts' && blackoutPoints.map((point) => (
                            <Marker
                                key={point.building_id}
                                position={[point.coordinates.lat, point.coordinates.lng]}
                                icon={getBlackoutIcon(point.blackout_types)}
                            >
                                <Popup>
                                    <div>
                                        <h4 className="font-medium">{point.address}</h4>
                                        <p><strong>Отключений:</strong> {point.blackout_count}</p>
                                        <p><strong>Типы:</strong> {point.blackout_types.join(', ')}</p>
                                    </div>
                                </Popup>
                            </Marker>
                        ))}

                        {mapMode === 'stability' && stabilityData.map((location) => {
                            if (!location.polygon?.points) return null;

                            const positions = location.polygon.points.map(point => [point.lat, point.lon]);

                            return (
                                <Polygon
                                    key={location.id || location.name}
                                    positions={positions}
                                    pathOptions={{
                                        fillColor: getStabilityColor(location.stability?.stability_level),
                                        fillOpacity: 0.4,
                                        color: '#000',
                                        weight: 1,
                                        opacity: 0.6
                                    }}
                                >
                                    <Popup>
                                        <div>
                                            <h4 className="font-medium">{location.name}</h4>
                                            <p><strong>Индекс:</strong> {location.stability?.index?.toFixed(2) || 'N/A'}
                                            </p>
                                            <p>
                                                <strong>Уровень:</strong> {getStabilityLevelText(location.stability?.stability_level)}
                                            </p>
                                        </div>
                                    </Popup>
                                </Polygon>
                            );
                        })}
                    </MapContainer>
                </div>
            </div>
        </div>
    );
}

export default MapBlackouts;