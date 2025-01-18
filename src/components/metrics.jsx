import YearToDateAvg from './year-to-date-avg';
import UpComingShipment from './upComingShipment';
import LastMonthDetails from './lastMonthDetails';
import { useSelector } from 'react-redux';

export default function Metrics() {
  const metric = useSelector((state) => state.sideBar.metric);

  const renderMetric = () => {
    switch (metric) {
      case 'ytd average':
        return <YearToDateAvg />;
      case 'forecast':
        return <UpComingShipment />;
      case 'last month details':
        return <LastMonthDetails />;
      default:
        return null; 
    }
  };

  return (
    <>
      <div className="w-4/5 flex flex-col justify-center items-center">
        {renderMetric()}
      </div>
    </>
  );
}
