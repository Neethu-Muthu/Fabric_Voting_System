// import React, { useState } from "react";
// import axios from "axios";
// import { FaVoteYea, FaSearch, FaTimesCircle } from "react-icons/fa";

// const VotingBoothDashboard = () => {
//   const [voteId, setVoteId] = useState("");
//   const [voterId, setVoterId] = useState("");
//   const [candidateId, setCandidateId] = useState("");
//   const [electionId, setElectionId] = useState("");
//   const [result, setResult] = useState(null);
//   const [voteDetails, setVoteDetails] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const handleOpenVoting = async () => {
//     setLoading(true);
//     try {
//       const response = await axios.post("/open-voting", { electionId });
//       setResult(response.data.message);
//     } catch (error) {
//       setResult(`Error: ${error.response?.data?.message || error.message}`);
//     }
//     setLoading(false);
//   };

//   const handleCastVote = async () => {
//     setLoading(true);
//     try {
//       const response = await axios.post("/cast-vote", {
//         voteId,
//         voterId,
//         candidateId,
//         electionId,
//       });
//       setResult(response.data.message);
//     } catch (error) {
//       setResult(`Error: ${error.response?.data?.message || error.message}`);
//     }
//     setLoading(false);
//   };

//   const handleEndVoting = async () => {
//     setLoading(true);
//     try {
//       const response = await axios.post("/end-voting", { electionId });
//       setResult(response.data.message);
//     } catch (error) {
//       setResult(`Error: ${error.response?.data?.message || error.message}`);
//     }
//     setLoading(false);
//   };

//   const handleGetVote = async () => {
//     setLoading(true);
//     try {
//       const response = await axios.post("/get-vote", { voteId });
//       setVoteDetails(response.data.data?.value || "No data found");
//     } catch (error) {
//       setVoteDetails(
//         `Error: ${error.response?.data?.message || error.message}`
//       );
//     }
//     setLoading(false);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-r from-blue-200 to-indigo-400 p-10 text-white">
//       <h1 className="text-4xl font-bold text-center mb-8">
//         VotingBooth Dashboard
//       </h1>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//         {/* Cast Vote Section */}
//         <div className="bg-blue-700 rounded-lg p-6 shadow-lg">
//           <h2 className="text-2xl font-semibold mb-4">Cast Vote</h2>
//           <div className="space-y-4">
//             <input
//               type="text"
//               placeholder="Vote ID"
//               className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white"
//               value={voteId}
//               onChange={(e) => setVoteId(e.target.value)}
//             />
//             <input
//               type="text"
//               placeholder="Voter ID"
//               className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white"
//               value={voterId}
//               onChange={(e) => setVoterId(e.target.value)}
//             />
//             <input
//               type="text"
//               placeholder="Candidate ID"
//               className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white"
//               value={candidateId}
//               onChange={(e) => setCandidateId(e.target.value)}
//             />
//             <input
//               type="text"
//               placeholder="Election ID"
//               className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white"
//               value={electionId}
//               onChange={(e) => setElectionId(e.target.value)}
//             />
//             <button
//               onClick={handleCastVote}
//               className="w-full py-3 mt-4 bg-green-300 rounded-lg flex items-center justify-center hover:bg-green-700 transition transform hover:scale-105"
//             >
//               <FaVoteYea className="mr-2" /> Cast Vote
//             </button>
//           </div>
//         </div>

//         {/* View Vote Section */}
//         <div className="bg-purple-500 rounded-lg p-6 shadow-lg">
//           <h2 className="text-2xl font-semibold mb-4">View Vote Details</h2>
//           <input
//             type="text"
//             placeholder="Vote ID"
//             className="w-full px-4 py-2 rounded-lg bg-gray-600 text-white mb-4"
//             value={voteId}
//             onChange={(e) => setVoteId(e.target.value)}
//           />
//           <button
//             onClick={handleGetVote}
//             className="w-full py-3 bg-indigo-500 rounded-lg flex items-center justify-center hover:bg-indigo-200 transition transform hover:scale-105"
//           >
//             <FaSearch className="mr-2" /> View Vote
//           </button>
//           {voteDetails && (
//             <div className="mt-4 bg-gray-600 p-4 rounded-lg">
//               <h3 className="text-lg font-bold">Vote Details</h3>
//               <p>
//                 {typeof voteDetails === "string"
//                   ? voteDetails
//                   : JSON.stringify(voteDetails)}
//               </p>
//             </div>
//           )}
//         </div>

//         {/* Open + End Voting Section */}
//         <div className="bg-red-400 rounded-lg p-6 shadow-lg space-y-6">
//           <h2 className="text-2xl font-semibold">Manage Voting</h2>

//           <input
//             type="text"
//             placeholder="Election ID"
//             className="w-full px-4 py-2 rounded-lg bg-gray-500 text-white"
//             value={electionId}
//             onChange={(e) => setElectionId(e.target.value)}
//           />

//           <button
//             onClick={handleOpenVoting}
//             className="w-full py-3 bg-yellow-200 rounded-lg flex items-center justify-center hover:bg-yellow-600 transition transform hover:scale-105"
//           >
//             🟢 Open Voting
//           </button>

//           <button
//             onClick={handleEndVoting}
//             className="w-full py-3 bg-red-300 rounded-lg flex items-center justify-center hover:bg-red-800 transition transform hover:scale-105"
//           >
//             <FaTimesCircle className="mr-2" /> End Voting
//           </button>
//         </div>
//       </div>

//       {/* Display result or error message */}
//       {result && (
//         <div className="mt-8 bg-black bg-opacity-50 p-4 rounded-lg shadow-lg">
//           <h3 className="text-lg font-bold">Result</h3>
//           <p>{result}</p>
//         </div>
//       )}
//       {loading && <p className="text-center text-lg mt-4">Loading...</p>}
//     </div>
//   );
// };

// export default VotingBoothDashboard;




import React, { useState } from "react";
import axios from "axios";
import { FaVoteYea, FaSearch, FaTimesCircle, FaTrophy } from "react-icons/fa";

const VotingBooth = () => {
  const [voteId, setVoteId] = useState("");
  const [voterId, setVoterId] = useState("");
  const [candidateId, setCandidateId] = useState("");
  const [electionId, setElectionId] = useState("");
  const [commissionerId, setCommissionerId] = useState("");
  const [result, setResult] = useState(null);
  const [voteDetails, setVoteDetails] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleOpenVoting = async () => {
    setLoading(true);
    try {
      const response = await axios.post("api/open-voting", { electionId });
      setResult(response.data.message);
    } catch (error) {
      setResult(`Error: ${error.response?.data?.message || error.message}`);
    }
    setLoading(false);
  };

  const handleCastVote = async () => {
    setLoading(true);
    try {
      const response = await axios.post("api/cast-vote", {
        voteId,
        voterId,
        candidateId,
        electionId,
      });
      setResult(response.data.message);
    } catch (error) {
      setResult(`Error: ${error.response?.data?.message || error.message}`);
    }
    setLoading(false);
  };

  const handleEndVoting = async () => {
    setLoading(true);
    try {
      const response = await axios.post("api/end-voting", { electionId });
      setResult(response.data.message);
    } catch (error) {
      setResult(`Error: ${error.response?.data?.message || error.message}`);
    }
    setLoading(false);
  };

  const handleDeclareWinner = async () => {
    setLoading(true);
    try {
      const response = await axios.post("api/declare-winner", {
        electionId,
        commissionerId,
      });
      setResult(response.data.message);
    } catch (error) {
      setResult(`Error: ${error.response?.data?.message || error.message}`);
    }
    setLoading(false);
  };

  const handleGetVote = async () => {
    setLoading(true);
    try {
      const response = await axios.post("/get-vote", { voteId });
      setVoteDetails(response.data.data?.value || "No data found");
    } catch (error) {
      setVoteDetails(
        `Error: ${error.response?.data?.message || error.message}`
      );
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-200 to-indigo-400 p-10 text-white">
      <h1 className="text-4xl font-bold text-center mb-8">
        VotingBooth Dashboard
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cast Vote Section */}
        <div className="bg-blue-700 rounded-lg p-6 shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">Cast Vote</h2>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Vote ID"
              className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white"
              value={voteId}
              onChange={(e) => setVoteId(e.target.value)}
            />
            <input
              type="text"
              placeholder="Voter ID"
              className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white"
              value={voterId}
              onChange={(e) => setVoterId(e.target.value)}
            />
            <input
              type="text"
              placeholder="Candidate ID"
              className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white"
              value={candidateId}
              onChange={(e) => setCandidateId(e.target.value)}
            />
            <input
              type="text"
              placeholder="Election ID"
              className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white"
              value={electionId}
              onChange={(e) => setElectionId(e.target.value)}
            />
            <button
              onClick={handleCastVote}
              className="w-full py-3 mt-4 bg-green-300 rounded-lg flex items-center justify-center hover:bg-green-700 transition transform hover:scale-105"
            >
              <FaVoteYea className="mr-2" /> Cast Vote
            </button>
          </div>
        </div>

        {/* View Vote Section */}
        <div className="bg-purple-500 rounded-lg p-6 shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">View Vote Details</h2>
          <input
            type="text"
            placeholder="Vote ID"
            className="w-full px-4 py-2 rounded-lg bg-gray-600 text-white mb-4"
            value={voteId}
            onChange={(e) => setVoteId(e.target.value)}
          />
          <button
            onClick={handleGetVote}
            className="w-full py-3 bg-indigo-500 rounded-lg flex items-center justify-center hover:bg-indigo-200 transition transform hover:scale-105"
          >
            <FaSearch className="mr-2" /> View Vote
          </button>
          {voteDetails && (
            <div className="mt-4 bg-gray-600 p-4 rounded-lg">
              <h3 className="text-lg font-bold">Vote Details</h3>
              <p>
                {typeof voteDetails === "string"
                  ? voteDetails
                  : JSON.stringify(voteDetails)}
              </p>
            </div>
          )}
        </div>

        {/* Open, End, Declare Winner Section */}
        <div className="bg-red-400 rounded-lg p-6 shadow-lg space-y-6">
          <h2 className="text-2xl font-semibold">Manage Voting</h2>

          <input
            type="text"
            placeholder="Election ID"
            className="w-full px-4 py-2 rounded-lg bg-gray-500 text-white"
            value={electionId}
            onChange={(e) => setElectionId(e.target.value)}
          />

          <button
            onClick={handleOpenVoting}
            className="w-full py-3 bg-yellow-200 rounded-lg flex items-center justify-center hover:bg-yellow-600 transition transform hover:scale-105"
          >
            🟢 Open Voting
          </button>

          <button
            onClick={handleEndVoting}
            className="w-full py-3 bg-red-300 rounded-lg flex items-center justify-center hover:bg-red-800 transition transform hover:scale-105"
          >
            <FaTimesCircle className="mr-2" /> End Voting
          </button>

          <input
            type="text"
            placeholder="Commissioner ID"
            className="w-full px-4 py-2 rounded-lg bg-gray-500 text-white"
            value={commissionerId}
            onChange={(e) => setCommissionerId(e.target.value)}
          />

          <button
            onClick={handleDeclareWinner}
            className="w-full py-3 bg-green-500 rounded-lg flex items-center justify-center hover:bg-green-800 transition transform hover:scale-105"
          >
            <FaTrophy className="mr-2" /> Declare Winner
          </button>
        </div>
      </div>

      {/* Display result or error message */}
      {result && (
        <div className="mt-8 bg-black bg-opacity-50 p-4 rounded-lg shadow-lg">
          <h3 className="text-lg font-bold">Result</h3>
          <p>{result}</p>
        </div>
      )}
      {loading && <p className="text-center text-lg mt-4">Loading...</p>}
    </div>
  );
};

export default VotingBooth;
