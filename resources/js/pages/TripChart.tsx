import React, { useEffect, useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  CartesianGrid, LineChart, Line
} from 'recharts';

interface Trip {
  id: number;
  destination: string;
  distance: number;
  cost: number;
}

const TripChart = () => {
  const [trips, setTrips] = useState<Trip[]>([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/trips")
      .then(res => res.json())
      .then(data => setTrips(data));
  }, []);

  return (
    <div className="p-10 flex flex-col items-center border rounded-md">

      <h2 className="text-xl mb-4">Trip Distance</h2>

      <BarChart width={600} height={300} data={trips}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="destination" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="distance" fill="#8884d8" />
      </BarChart>

      <h2 className="text-xl mt-10 mb-4">Trip Cost</h2>

      <LineChart width={600} height={300} data={trips}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="destination" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="cost" stroke="#82ca9d" />
      </LineChart>

    </div>
  );
};

export default TripChart;
