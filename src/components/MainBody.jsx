import Search from './Search.jsx';
import CurrentBlackouts from './CurrentBlackouts.jsx';
import Organisations from './Organisations.jsx';
import StatisticsBlackouts from './StatisticsBlackouts.jsx';
import MapBlackouts from './MapBlackouts.jsx';
import DailySummary from './DailySummary.jsx';

function MainContent() {
    return (
        <main className="flex-grow p-6">
            <div className="max-w-6xl mx-auto px-4">
                <Search />
                
                <div className="flex flex-col lg:flex-row gap-6 mb-6 lg:items-stretch">
                    <div className="flex-1">
                        <CurrentBlackouts />
                    </div>
                    <div className="lg:w-80">
                        <Organisations />
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-6 mb-6">
                    <div className="flex-1">
                        <StatisticsBlackouts />
                    </div>
                    <DailySummary />
                </div>

                <MapBlackouts />
            </div>
        </main>
    );
}

export default MainContent;