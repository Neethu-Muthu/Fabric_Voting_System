import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CommissionerPage = () => {
  const navigate = useNavigate();

  const [electionId, setElectionId] = useState("");
  const [commissionerName, setCommissionerName] = useState("");
  const [electionName, setElectionName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [electionData, setElectionData] = useState(null);
  const [showElectionIdInput, setShowElectionIdInput] = useState(false);

  const openForm = () => setShowForm(true);
  const closeForm = () => setShowForm(false);
  const openElectionIdInput = () => setShowElectionIdInput(true);
  const closeElectionIdInput = () => setShowElectionIdInput(false);

  const submitForm = (e) => {
    e.preventDefault();
    const newElection = {
      electionId,
      commissionerName,
      electionName,
      startDate,
      endDate,
      description,
    };
    declareElection(newElection);
  };

  const declareElection = async (newElection) => {
    try {
      const res = await fetch("/api/declareelection", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newElection),
      });
      const result = await res.json();
      if (result.success) {
        setMessage(`✅ ${result.message}`);
        setElectionId("");
        setCommissionerName("");
        setElectionName("");
        setStartDate("");
        setEndDate("");
        setDescription("");
        closeForm();
      } else {
        setMessage(`❌ ${result.message}`);
      }
    } catch (error) {
      console.error("Request error:", error);
      setMessage("❌ An error occurred while declaring the election.");
    }
  };

  const fetchElectionData = async (id) => {
    try {
      const res = await fetch("/api/readelection", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ electionId: id }),
      });
      const result = await res.json();
      if (result.success) {
        setElectionData(result.data.value);
        closeElectionIdInput();
      } else {
        setMessage("❌ Election data not found.");
      }
    } catch (error) {
      console.error("Request error:", error);
      setMessage("❌ Error fetching election data.");
    }
  };

  return (
    <section className="bg-gradient-to-br from-blue-50 to-white min-h-screen px-4 py-8 flex flex-col items-center">
      <div className="flex justify-between w-full max-w-5xl items-center mb-6">
        <h1 className="text-4xl font-bold text-blue-800">
          Commissioner Dashboard
        </h1>
        <button
          onClick={() => navigate("/")}
          className="bg-gray-700 hover:bg-gray-800 text-white py-2 px-4 rounded shadow"
        >
          🏠 Home
        </button>
      </div>

      <div className="flex space-x-6 mb-10">
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded shadow-md transition"
          onClick={openForm}
        >
          ➕ Declare Election
        </button>
        <button
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded shadow-md transition"
          onClick={openElectionIdInput}
        >
          🔍 Get Election Data
        </button>
      </div>

      {message && (
        <div
          className={`mb-6 px-6 py-3 rounded text-lg font-medium shadow-md ${
            message.startsWith("✅")
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-700"
          }`}
        >
          {message}
        </div>
      )}

      {/* Declare Election Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-10">
          <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-xl">
            <h2 className="text-2xl font-bold mb-4 text-center text-blue-700">
              Declare New Election
            </h2>
            <form onSubmit={submitForm} className="space-y-4">
              {[
                {
                  label: "Election ID",
                  value: electionId,
                  setter: setElectionId,
                  placeholder: "eg. Election-01",
                },
                {
                  label: "Commissioner Name",
                  value: commissionerName,
                  setter: setCommissionerName,
                },
                {
                  label: "Election Name",
                  value: electionName,
                  setter: setElectionName,
                },
              ].map(({ label, value, setter, placeholder }, i) => (
                <div key={i}>
                  <label className="font-semibold text-gray-700 block">
                    {label}
                  </label>
                  <input
                    type="text"
                    value={value}
                    required
                    placeholder={placeholder}
                    onChange={(e) => setter(e.target.value)}
                    className="w-full px-3 py-2 border rounded-md"
                  />
                </div>
              ))}

              <div>
                <label className="font-semibold text-gray-700 block">
                  Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  required
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3 py-2 border rounded-md"
                />
              </div>
              <div>
                <label className="font-semibold text-gray-700 block">
                  End Date
                </label>
                <input
                  type="date"
                  value={endDate}
                  required
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-3 py-2 border rounded-md"
                />
              </div>
              <div>
                <label className="font-semibold text-gray-700 block">
                  Description
                </label>
                <textarea
                  value={description}
                  required
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 border rounded-md"
                />
              </div>

              <div className="flex justify-between mt-6">
                <button
                  type="button"
                  onClick={closeForm}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold px-4 py-2 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Get Election ID Input Modal */}
      {showElectionIdInput && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-10">
          <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
            <h2 className="text-xl font-semibold text-center mb-4 text-green-700">
              Enter Election ID
            </h2>
            <input
              type="text"
              placeholder="eg. Election-01"
              value={electionId}
              onChange={(e) => setElectionId(e.target.value)}
              className="w-full px-3 py-2 border rounded mb-4"
            />
            <div className="flex justify-between">
              <button
                onClick={closeElectionIdInput}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold px-4 py-2 rounded"
              >
                Cancel
              </button>
              <button
                onClick={() => fetchElectionData(electionId)}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 rounded"
              >
                Fetch
              </button>
            </div>
          </div>
        </div>
      )}

      {electionData && (
        <div className="mt-10 w-full max-w-2xl bg-white rounded-xl shadow p-6">
          <h3 className="text-2xl font-bold mb-4 text-blue-800">
            Election Details
          </h3>
          <div className="space-y-2 text-gray-800">
            <p>
              <strong>Commissioner Name:</strong>{" "}
              {electionData.commissionerName}
            </p>
            <p>
              <strong>Election Name:</strong> {electionData.electionName}
            </p>
            <p>
              <strong>Election ID:</strong> {electionData.electionId}
            </p>
            <p>
              <strong>Description:</strong> {electionData.description}
            </p>
            <p>
              <strong>Start Date:</strong> {electionData.startDate}
            </p>
            <p>
              <strong>End Date:</strong> {electionData.endDate}
            </p>
            <p>
              <strong>Status:</strong> {electionData.status}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default CommissionerPage;
