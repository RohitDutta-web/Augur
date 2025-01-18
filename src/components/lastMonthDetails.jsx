
import { BarChart } from '@mui/x-charts/BarChart';

const dataset = [
  {
    Quantity: 21,
    date: 1,
  },
  {
   
    Quantity: 28,
    date: 2,
  },
  {
 
    Quantity: 41,
    date: 3,
  },
  {
   
    Quantity: 73,
    date: 4,
  },
  {
    Quantity: 1000,
    date: 5,
  }
];



const chartSetting = {
  xAxis: [
    {
      label: 'Last month shipment details',
    },
  ],
  width: 700,
  height: 400
};

export default function LastMonthDetails() {
  return (
    <>
      <p className='w-full text-center font-bold mt-2 mb-10'>Last month shipment details</p>
      <BarChart
        className='ml-10 '
      dataset={dataset}
      yAxis={[{ scaleType: 'band', dataKey: 'date' }]}
      series={[{ dataKey: 'Quantity', label: 'Quantity' }]}
      layout="horizontal"
      {...chartSetting}
    />
    </>
  );
}