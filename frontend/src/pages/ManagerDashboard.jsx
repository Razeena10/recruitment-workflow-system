import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "../api/axios";
import Navbar from "../components/Navbar";

const ManagerDashboard = () => {
  const [stats, setStats] = useState({
    projects: 0,
    clients: 0,
    trainees: 0,
    vendors: 0,
  });
  const [recentProjects, setRecentProjects] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [projects, clients, trainees, vendors] = await Promise.all([
        axios.get("/projects"),
        axios.get("/clients"),
        axios.get("/trainees"),
        axios.get("/vendors"),
      ]);

      setStats({
        projects: projects.data.length,
        clients: clients.data.length,
        trainees: trainees.data.length,
        vendors: vendors.data.length,
      });

      setRecentProjects(projects.data.slice(0, 5));
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">
          Account Manager Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-gray-500 text-sm font-semibold mb-2">
              Total Projects
            </h3>
            <p className="text-4xl font-bold text-blue-600">{stats.projects}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-gray-500 text-sm font-semibold mb-2">
              Total Clients
            </h3>
            <p className="text-4xl font-bold text-green-600">{stats.clients}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-gray-500 text-sm font-semibold mb-2">
              Total Trainees
            </h3>
            <p className="text-4xl font-bold text-purple-600">{stats.trainees}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-gray-500 text-sm font-semibold mb-2">
              Total Vendors
            </h3>
            <p className="text-4xl font-bold text-orange-600">{stats.vendors}</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800">
            Recent Projects
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Client
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentProjects.map((project) => (
                  <tr key={project._id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {project.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">
                        {project.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {project.client?.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                        {project.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            to="/projects"
            className="bg-blue-600 text-white p-6 rounded-lg shadow-md hover:bg-blue-700 transition text-center"
          >
            <h3 className="text-xl font-bold mb-2">Manage Projects</h3>
            <p className="text-sm">Create and manage client projects</p>
          </Link>
          <Link
            to="/vendors"
            className="bg-green-600 text-white p-6 rounded-lg shadow-md hover:bg-green-700 transition text-center"
          >
            <h3 className="text-xl font-bold mb-2">Manage Vendors</h3>
            <p className="text-sm">Add and assign training vendors</p>
          </Link>
          <Link
            to="/trainees"
            className="bg-purple-600 text-white p-6 rounded-lg shadow-md hover:bg-purple-700 transition text-center"
          >
            <h3 className="text-xl font-bold mb-2">Manage Trainees</h3>
            <p className="text-sm">Track trainee progress and status</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;
