import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axios";
import Navbar from "../components/Navbar";

const ClientDashboard = () => {
  const [projects, setProjects] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchClientData();
  }, []);

  const fetchClientData = async () => {
    try {
      const [projectsRes, interviewsRes] = await Promise.all([
        axios.get("/projects"),
        axios.get("/interviews"),
      ]);
      setProjects(projectsRes.data);
      setInterviews(interviewsRes.data);
    } catch (error) {
      console.error("Error fetching client data:", error);
    }
  };

  const handleInterviewAction = async (interviewId, status) => {
    try {
      await axios.put(`/interviews/${interviewId}`, { status });
      fetchClientData();
    } catch (error) {
      console.error("Error updating interview:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">
          Client Dashboard
        </h1>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold mb-4 text-gray-800">My Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project) => (
              <div
                key={project._id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition cursor-pointer"
                onClick={() => navigate(`/projects`)}
              >
                <h3 className="font-bold text-lg mb-2">{project.name}</h3>
                <p className="text-sm text-gray-600 mb-2">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">
                    {project.type}
                  </span>
                  <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                    {project.status}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Trainings: {project.trainings?.length || 0}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800">
            Candidate Interviews
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Trainee
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Project
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {interviews.map((interview) => (
                  <tr key={interview._id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {interview.trainee?.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {interview.project?.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {new Date(interview.scheduledDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800">
                        {interview.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex space-x-2">
                        {interview.status === "scheduled" && (
                          <button
                            onClick={() =>
                              handleInterviewAction(
                                interview._id,
                                "shortlisted"
                              )
                            }
                            className="bg-blue-500 text-white px-3 py-1 rounded text-xs hover:bg-blue-600"
                          >
                            Shortlist
                          </button>
                        )}
                        {interview.status === "shortlisted" && (
                          <button
                            onClick={() =>
                              handleInterviewAction(interview._id, "offered")
                            }
                            className="bg-green-500 text-white px-3 py-1 rounded text-xs hover:bg-green-600"
                          >
                            Send Offer
                          </button>
                        )}
                        {interview.status === "offered" && (
                          <button
                            onClick={() =>
                              handleInterviewAction(interview._id, "hired")
                            }
                            className="bg-purple-500 text-white px-3 py-1 rounded text-xs hover:bg-purple-600"
                          >
                            Hire
                          </button>
                        )}
                        {interview.status !== "hired" &&
                          interview.status !== "rejected" && (
                            <button
                              onClick={() =>
                                handleInterviewAction(interview._id, "rejected")
                              }
                              className="bg-red-500 text-white px-3 py-1 rounded text-xs hover:bg-red-600"
                            >
                              Reject
                            </button>
                          )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;
