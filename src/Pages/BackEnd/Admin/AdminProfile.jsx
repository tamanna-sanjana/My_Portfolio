import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const AdminProfile = () => {
  // Dummy chart data
  const userStats = [
    { name: "Jan", users: 400 },
    { name: "Feb", users: 300 },
    { name: "Mar", users: 500 },
    { name: "Apr", users: 200 },
    { name: "May", users: 350 },
  ];

  const bookingStats = [
    { name: "Court A", bookings: 50 },
    { name: "Court B", bookings: 80 },
    { name: "Court C", bookings: 65 },
    { name: "Court D", bookings: 40 },
  ];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Admin Profile</h1>

      {/* Profile Info */}
      <div className="bg-white shadow rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Profile Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600">
          <div>
            <p>
              <span className="font-semibold">Name:</span> Tamanna Sanjana
            </p>
            <p>
              <span className="font-semibold">Email:</span>{" "}
              admin@example.com
            </p>
          </div>
          <div>
            <p>
              <span className="font-semibold">Role:</span> Super Admin
            </p>
            <p>
              <span className="font-semibold">Joined:</span> Jan 1, 2024
            </p>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* User Growth Chart */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">
            Monthly User Growth
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={userStats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="users" fill="#4f46e5" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Booking Stats Chart */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">
            Court Booking Stats
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={bookingStats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="bookings" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;
