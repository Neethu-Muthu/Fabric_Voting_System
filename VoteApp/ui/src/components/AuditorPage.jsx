// // src/components/AuditorPage.jsx
// import React, { useState } from "react";
// import { FaVoteYea, FaListOl, FaClipboardCheck } from "react-icons/fa";

// const AuditorPage = () => {
//   const [activeTab, setActiveTab] = useState("viewElectionStatus");
//   const [electionId, setElectionId] = useState("");
//   const [candidateVotes, setCandidateVotes] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // Mock functions (replace these with real API calls)
//   const handleViewElectionStatus = () => {
//     setLoading(true);
//     // Simulate fetching candidate votes
//     setTimeout(() => {
//       setCandidateVotes([
//         { candidateId: "C1", candidateName: "Alice", voteCount: 120 },
//         { candidateId: "C2", candidateName: "Bob", voteCount: 95 },
//       ]);
//       setLoading(false);
//     }, 1000);
//   };

//   const handleDeclareVoteCount = () => {
//     alert(`Vote count declared for election ${electionId}.`);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-purple-200 to-indigo-700 flex flex-col items-center py-10 px-4 text-white">
//       <h2 className="text-4xl font-bold mb-8">Auditor Dashboard</h2>

//       {/* Tab Navigation */}
//       <div className="flex space-x-4 mb-10">
//         <button
//           className={`px-5 py-2 rounded-lg font-semibold transition ${
//             activeTab === "viewElectionStatus"
//               ? "bg-white text-purple-700 shadow-md transform scale-105"
//               : "bg-purple-600 hover:bg-opacity-80"
//           }`}
//           onClick={() => setActiveTab("viewElectionStatus")}
//         >
//           View Election Status
//         </button>
//         <button
//           className={`px-5 py-2 rounded-lg font-semibold transition ${
//             activeTab === "declareVoteCount"
//               ? "bg-white text-purple-700 shadow-md transform scale-105"
//               : "bg-purple-600 hover:bg-opacity-80"
//           }`}
//           onClick={() => setActiveTab("declareVoteCount")}
//         >
//           Declare Vote Count
//         </button>
//       </div>

//       {/* Tab Content */}
//       <div className="bg-white text-gray-900 rounded-lg shadow-lg p-8 w-full max-w-md">
//         {activeTab === "viewElectionStatus" && (
//           <div className="space-y-6">
//             <h3 className="text-2xl font-semibold text-gray-700 flex items-center">
//               <FaListOl className="text-purple-500 mr-2" /> View Election Status
//             </h3>
//             <input
//               type="text"
//               name="electionId"
//               placeholder="Enter Election ID"
//               value={electionId}
//               onChange={(e) => setElectionId(e.target.value)}
//               className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-300"
//               required
//             />
//             <button
//               onClick={handleViewElectionStatus}
//               className="w-full bg-purple-600 text-white py-2 rounded-lg font-semibold hover:bg-purple-700 transition"
//               disabled={loading}
//             >
//               {loading ? "Loading..." : "View Status"}
//             </button>
//             {candidateVotes.length > 0 && (
//               <div className="mt-6 space-y-4">
//                 <h4 className="text-xl font-semibold text-gray-700">
//                   Candidate Vote Counts
//                 </h4>
//                 {candidateVotes.map((candidate) => (
//                   <div
//                     key={candidate.candidateId}
//                     className="flex justify-between items-center px-4 py-2 bg-gray-100 rounded-lg"
//                   >
//                     <span>{candidate.candidateName}</span>
//                     <span className="font-semibold text-indigo-700">
//                       {candidate.voteCount} votes
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         )}

//         {activeTab === "declareVoteCount" && (
//           <div className="space-y-6">
//             <h3 className="text-2xl font-semibold text-gray-700 flex items-center">
//               <FaClipboardCheck className="text-indigo-500 mr-2" /> Declare Vote
//               Count
//             </h3>
//             <input
//               type="text"
//               name="electionId"
//               placeholder="Enter Election ID"
//               value={electionId}
//               onChange={(e) => setElectionId(e.target.value)}
//               className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-300"
//               required
//             />
//             <button
//               onClick={handleDeclareVoteCount}
//               className="w-full bg-indigo-500 text-white py-2 rounded-lg font-semibold hover:bg-indigo-600 transition"
//             >
//               Declare Vote Count
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AuditorPage;



import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { ToastContainer, toast } from "react-toastify";
import { ClipLoader } from "react-spinners";
import { FaVoteYea, FaSearch, FaTimesCircle, FaTrophy } from "react-icons/fa";
import "react-toastify/dist/ReactToastify.css";

const AuditorPage = () => {
  const [loading, setLoading] = useState(false);
  const [voteDetails, setVoteDetails] = useState(null);
  const [winner, setWinner] = useState(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  const notify = (msg, type = "success") =>
    toast[type](msg, { position: "top-right" });

  const electionId = watch("electionId") || "";
  const commissionerId = watch("commissionerId") || "";

  const handleOpenVoting = async () => {
    if (!electionId) {
      notify("Election ID is required", "error");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/open-voting", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ electionId }),
      });

      const result = await response.json();
      if (result.success) {
        notify("Voting opened successfully!", "success");
      } else {
        notify(result.message || "Failed to open voting", "error");
      }
    } catch (error) {
      console.error("Error opening voting:", error);
      notify("Error opening voting", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleCastVote = async (data) => {
    setLoading(true);
    try {
      const response = await fetch("/cast-vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      if (result.success) {
        notify("Vote cast successfully!", "success");
      } else {
        notify(result.message || "Failed to cast vote", "error");
      }
    } catch (error) {
      console.error("Error casting vote:", error);
      notify("Error casting vote", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleEndVoting = async () => {
    if (!electionId) {
      notify("Election ID is required", "error");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/end-voting", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ electionId }),
      });

      const result = await response.json();
      if (result.success) {
        notify("Voting ended successfully!", "success");
      } else {
        notify(result.message || "Failed to end voting", "error");
      }
    } catch (error) {
      console.error("Error ending voting:", error);
      notify("Error ending voting", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDeclareWinner = async () => {
    if (!electionId || !commissionerId) {
      notify("Election ID and Commissioner ID are required", "error");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/declare-winner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ electionId, commissionerId }),
      });

      const result = await response.json();
      if (result.success) {
        setWinner(result.data?.result || "Winner declared");
        notify("Winner declared successfully!", "success");
      } else {
        notify(result.message || "Failed to declare winner", "error");
      }
    } catch (error) {
      console.error("Error declaring winner:", error);
      notify("Error declaring winner", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleGetVote = async () => {
    const voteId = watch("voteId");
    if (!voteId) {
      notify("Vote ID is required", "error");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/get-vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ voteId }),
      });

      const result = await response.json();
      if (result.success) {
        setVoteDetails(result.data?.value || "No data found");
        notify("Vote details fetched", "success");
      } else {
        notify(result.message || "Failed to fetch vote details", "error");
      }
    } catch (error) {
      console.error("Error fetching vote:", error);
      notify("Error fetching vote details", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-200 to-indigo-400 p-4 md:p-10 text-white">
      <ToastContainer />
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-8">
        Voting Booth Dashboard
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cast Vote Section */}
        <div className="bg-blue-700 rounded-lg p-6 shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">Cast Vote</h2>
          <form onSubmit={handleSubmit(handleCastVote)} className="space-y-4">
            <input
              {...register("voteId", { required: true })}
              placeholder="Vote ID"
              className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white"
            />
            {errors.voteId && (
              <p className="text-red-300">Vote ID is required</p>
            )}

            <input
              {...register("voterId", { required: true })}
              placeholder="Voter ID"
              className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white"
            />
            {errors.voterId && (
              <p className="text-red-300">Voter ID is required</p>
            )}

            <input
              {...register("candidateId", { required: true })}
              placeholder="Candidate ID"
              className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white"
            />
            {errors.candidateId && (
              <p className="text-red-300">Candidate ID is required</p>
            )}

            <input
              {...register("electionId", { required: true })}
              placeholder="Election ID"
              className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white"
            />
            {errors.electionId && (
              <p className="text-red-300">Election ID is required</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 mt-4 bg-green-300 rounded-lg flex items-center justify-center hover:bg-green-700 transition transform hover:scale-105 disabled:opacity-50"
            >
              {loading ? (
                <ClipLoader size={20} color="#ffffff" />
              ) : (
                <>
                  <FaVoteYea className="mr-2" /> Cast Vote
                </>
              )}
            </button>
          </form>
        </div>

        {/* View Vote Section */}
        <div className="bg-purple-500 rounded-lg p-6 shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">View Vote Details</h2>
          <div className="space-y-4">
            <input
              {...register("voteId")}
              placeholder="Vote ID"
              className="w-full px-4 py-2 rounded-lg bg-gray-600 text-white"
            />
            <button
              onClick={handleGetVote}
              disabled={loading}
              className="w-full py-3 bg-indigo-500 rounded-lg flex items-center justify-center hover:bg-indigo-200 transition transform hover:scale-105 disabled:opacity-50"
            >
              {loading ? (
                <ClipLoader size={20} color="#ffffff" />
              ) : (
                <>
                  <FaSearch className="mr-2" /> View Vote
                </>
              )}
            </button>
            {voteDetails && (
              <div className="mt-4 bg-gray-600 p-4 rounded-lg max-h-60 overflow-y-auto">
                <h3 className="text-lg font-bold mb-2">Vote Details</h3>
                <pre className="text-sm whitespace-pre-wrap">
                  {typeof voteDetails === "string"
                    ? voteDetails
                    : JSON.stringify(voteDetails, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </div>

        {/* Voting Management Section */}
        <div className="space-y-6">
          {/* Open/End Voting */}
          <div className="bg-red-400 rounded-lg p-6 shadow-lg space-y-4">
            <h2 className="text-2xl font-semibold">Manage Voting</h2>
            <input
              {...register("electionId", { required: true })}
              placeholder="Election ID"
              className="w-full px-4 py-2 rounded-lg bg-gray-500 text-white"
            />

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={handleOpenVoting}
                disabled={loading || !electionId}
                className="py-3 bg-yellow-200 rounded-lg flex items-center justify-center hover:bg-yellow-600 transition transform hover:scale-105 disabled:opacity-50"
              >
                {loading ? (
                  <ClipLoader size={20} color="#000000" />
                ) : (
                  "🟢 Open Voting"
                )}
              </button>

              <button
                onClick={handleEndVoting}
                disabled={loading || !electionId}
                className="py-3 bg-red-300 rounded-lg flex items-center justify-center hover:bg-red-800 transition transform hover:scale-105 disabled:opacity-50"
              >
                {loading ? (
                  <ClipLoader size={20} color="#000000" />
                ) : (
                  <>
                    <FaTimesCircle className="mr-2" /> End Voting
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Declare Winner */}
          <div className="bg-green-600 rounded-lg p-6 shadow-lg space-y-4">
            <h2 className="text-2xl font-semibold">Declare Winner</h2>
            <input
              {...register("commissionerId", { required: true })}
              placeholder="Commissioner ID"
              className="w-full px-4 py-2 rounded-lg bg-gray-500 text-white"
            />

            <button
              onClick={handleDeclareWinner}
              disabled={loading || !electionId || !commissionerId}
              className="w-full py-3 bg-yellow-300 rounded-lg flex items-center justify-center hover:bg-yellow-500 transition transform hover:scale-105 disabled:opacity-50"
            >
              {loading ? (
                <ClipLoader size={20} color="#000000" />
              ) : (
                <>
                  <FaTrophy className="mr-2" /> Declare Winner
                </>
              )}
            </button>

            {winner && (
              <div className="mt-4 bg-gray-600 p-4 rounded-lg">
                <h3 className="text-lg font-bold">Winner</h3>
                <pre className="text-sm whitespace-pre-wrap">
                  {typeof winner === "string"
                    ? winner
                    : JSON.stringify(winner, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditorPage;