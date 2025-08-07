// import React, { useState, useEffect } from "react";
// import { useForm } from "react-hook-form";
// import Modal from "react-modal";
// import { ToastContainer, toast } from "react-toastify";
// import { ClipLoader } from "react-spinners";
// import { useTable, useSortBy, useGlobalFilter } from "react-table";
// import "react-toastify/dist/ReactToastify.css";

// Modal.setAppElement("#root");

// const VoterRegistrationPage = () => {
//   const [loading, setLoading] = useState(false);
//   const [modalType, setModalType] = useState(null);
//   const [publishedVoters, setPublishedVoters] = useState([]);
//   const [currentElectionId, setCurrentElectionId] = useState("");
//   const [activeTab, setActiveTab] = useState("candidates"); // 'candidates' or 'voters'

//   const {
//     register,
//     handleSubmit,
//     reset,
//     watch,
//     formState: { errors },
//   } = useForm();

//   const electionId = watch("electionId") || "";
//   const commissionerId = watch("commissionerId") || "";
//   const notify = (msg, type = "success") =>
//     toast[type](msg, { position: "top-right" });

//   const apiPost = async (url, body, successMsg) => {
//     setLoading(true);
//     try {
//       const res = await fetch(url, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(body),
//       });
//       const result = await res.json();
//       if (result.success) {
//         notify(successMsg || result.message);
//         return result;
//       } else {
//         notify(result.message || "Something went wrong", "error");
//         return null;
//       }
//     } catch {
//       notify("API call failed", "error");
//     } finally {
//       setLoading(false);
//     }
//   };

// const fetchPublishedVoters = async () => {
//   if (!electionId) {
//     notify("Election ID is required", "error");
//     return;
//   }

//   setLoading(true);
//   try {
//     const res = await fetch(`/api/voters/${electionId}`);
//     const result = await res.json();
//     console.log("Fetched voters:", result);

//     if (result.success) {
//       // Transform the data to match frontend expectations
//       const formattedVoters = result.data.map((voter) => ({
//         ...(voter.Record || voter), // Use Record if exists, otherwise use voter directly
//         voterId: voter.Key || voter.voterId, // Use Key if exists
//       }));

//       setPublishedVoters(formattedVoters);
//       setCurrentElectionId(electionId);

//       if (formattedVoters.length > 0) {
//         notify(`Found ${formattedVoters.length} voters`, "success");
//       } else {
//         notify("No voters found for this election", "info");
//       }
//     } else {
//       notify(result.message || "Failed to fetch voters", "error");
//     }
//   } catch (error) {
//     console.error("Fetch error:", error);
//     notify("Network error fetching voters", "error");
//   } finally {
//     setLoading(false);
//   }
// };

//   const fetchVerifiedVoters = async () => {
//     setLoading(true);
//     try {
//       const res = await fetch("/api/query-verified-voters", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ electionId }),
//       });
//       const result = await res.json();
//       if (result.success) {
//         return result.data;
//       } else {
//         notify("Failed to fetch verified voters", "error");
//         return [];
//       }
//     } catch (err) {
//       notify("Error fetching verified voters", "error");
//       return [];
//     } finally {
//       setLoading(false);
//     }
//   };

// const handlePublishVoters = async (data) => {
//   const { electionId, commissionerId } = data;

//   if (!electionId || !commissionerId) {
//     notify("Election ID and Commissioner ID are required", "error");
//     return;
//   }

//   if (commissionerId.length < 3) {
//     notify("Commissioner ID must be at least 3 characters", "error");
//     return;
//   }

//   try {
//     setLoading(true);
//     notify("Fetching verified voters...", "info");

//     // Get verified voters
//     const res = await fetch("/api/query-verified-voters", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ electionId }),
//     });

//     if (!res.ok) {
//       const errorData = await res.json().catch(() => ({}));
//       throw new Error(
//         errorData.message || `Failed to fetch voters (Status: ${res.status})`
//       );
//     }

//     const result = await res.json();

//     if (!result.success) {
//       notify(result.message || "Failed to fetch voters", "error");
//       return;
//     }

//     if (!result.data || result.data.length === 0) {
//       notify("No verified voters found to publish", "warning");
//       return;
//     }

//     // Prepare voter data
//     const votersToPublish = result.data.map((voter) => ({
//       voterId: voter.voterId,
//       voterName: voter.voterName,
//       status: voter.status,
//       electionId: voter.electionId,
//     }));

//     // Publish the voters
//     const publishRes = await fetch("/api/publish-voter-list", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         electionId,
//         commissionerId,
//         publishedVoterDetails: votersToPublish,
//       }),
//     });

//     const publishResult = await publishRes.json();

//     if (publishResult.success) {
//       notify("Voter list published successfully!", "success");
//       await fetchPublishedVoters();
//       reset();
//     } else {
//       notify(
//         publishResult.message || `Publish failed: ${publishRes.statusText}`,
//         "error"
//       );
//       if (publishResult.error) {
//         console.error("Backend error details:", publishResult.error);
//       }
//     }
//   } catch (error) {
//     console.error("Publish error:", error);
//     notify(`Publish failed: ${error.message}`, "error");
//   } finally {
//     setLoading(false);
//   }
// };

//   // Table component
//   const Table = ({ data, columns }) => {
//     const tableInstance = useTable(
//       { columns, data },
//       useGlobalFilter,
//       useSortBy
//     );
//     const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
//       tableInstance;

//     return (
//       <table
//         {...getTableProps()}
//         className="w-full mt-4 border rounded bg-white text-sm shadow"
//       >
//         <thead className="bg-blue-100">
//           {headerGroups.map((headerGroup) => (
//             <tr {...headerGroup.getHeaderGroupProps()}>
//               {headerGroup.headers.map((column) => (
//                 <th
//                   {...column.getHeaderProps(column.getSortByToggleProps())}
//                   className="p-3 border-b text-left"
//                 >
//                   {column.render("Header")}
//                 </th>
//               ))}
//             </tr>
//           ))}
//         </thead>
//         <tbody {...getTableBodyProps()}>
//           {rows.length > 0 ? (
//             rows.map((row) => {
//               prepareRow(row);
//               return (
//                 <tr {...row.getRowProps()} className="hover:bg-gray-50">
//                   {row.cells.map((cell) => (
//                     <td {...cell.getCellProps()} className="p-2 border-b">
//                       {cell.render("Cell")}
//                     </td>
//                   ))}
//                 </tr>
//               );
//             })
//           ) : (
//             <tr>
//               <td
//                 colSpan={columns.length}
//                 className="p-4 text-center text-gray-500"
//               >
//                 No records found
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     );
//   };

//   // Modal configurations
//   const voterModalConfig = {
//     registerVoter: {
//       title: "Register Voter",
//       onSubmit: (data) =>
//         apiPost("/api/register-voter", data, "Voter Registered!"),
//       fields: ["voterId", "voterName", "electionId"],
//     },
//     verifyVoter: {
//       title: "Verify Voter",
//       onSubmit: (data) => apiPost("/api/verify-voter", data, "Voter Verified!"),
//       fields: ["voterId", "electionId", "verificationStatus"],
//     },
//     completeVoterVerification: {
//       title: "Complete Voter Verification",
//       onSubmit: (data) =>
//         apiPost(
//           "/api/complete-voter-verification",
//           data,
//           "Voter Verification Completed!"
//         ),
//       fields: ["electionId"],
//     },
//     publishVoter: {
//       title: "Publish Voters",
//       onSubmit: handlePublishVoters,
//       fields: ["electionId", "commissionerId"],
//     },
//   };

//   useEffect(() => {
//     if (electionId && activeTab === "voters") {
//       fetchPublishedVoters();
//     }
//   }, [electionId, activeTab]);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-blue-50 to-white flex">
//       <ToastContainer />
//       <aside className="w-72 bg-white border-r shadow hidden md:block">
//         <div className="p-6 text-xl font-extrabold text-indigo-700 border-b">
//           Voter Authority
//         </div>

//         {/* Tab Navigation */}
//         <div className="flex border-b">
//           {/* <button
//             onClick={() => setActiveTab("candidates")}
//             className={`flex-1 py-2 text-sm font-medium ${
//               activeTab === "candidates"
//                 ? "bg-blue-100 text-blue-700"
//                 : "text-gray-600"
//             }`}
//           >
//             Candidates
//           </button> */}
//           <button
//             onClick={() => setActiveTab("voters")}
//             className={`flex-1 py-2 text-sm font-medium ${
//               activeTab === "voters"
//                 ? "bg-blue-100 text-blue-700"
//                 : "text-gray-600"
//             }`}
//           >
//             Voters
//           </button>
//         </div>

//         {/* Voter Actions */}
//         {activeTab === "voters" && (
//           <nav className="p-4 space-y-2 text-sm">
//             <button
//               onClick={() => setModalType("registerVoter")}
//               className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
//             >
//               Register Voter
//             </button>
//             <button
//               onClick={() => setModalType("verifyVoter")}
//               className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
//             >
//               Verify Voter
//             </button>
//             <button
//               onClick={() => setModalType("completeVoterVerification")}
//               className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
//             >
//               Complete Verification
//             </button>
//             <button
//               onClick={() => setModalType("publishVoter")}
//               className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
//             >
//               Publish Voter List
//             </button>
//             <button
//               onClick={fetchPublishedVoters}
//               className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
//             >
//               Refresh Voters
//             </button>
//           </nav>
//         )}
//       </aside>

//       <main className="flex-1 p-6">
//         <div className="bg-white p-6 rounded shadow-md">
//           <h1 className="text-2xl font-bold text-blue-800 mb-4">
//             {activeTab === "voters"
//               ? "Voter Registration"
//               : "Candidate Registration"}
//             {currentElectionId && ` - Election ${currentElectionId}`}
//           </h1>

//           {/* Election ID Input */}
//           <div className="mb-6">
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Election ID
//             </label>
//             <input
//               {...register("electionId", { required: true })}
//               className="w-full p-2 border rounded"
//               placeholder="Enter Election ID (e.g. E2025)"
//             />
//             {errors.electionId && (
//               <p className="text-red-500 text-sm">Election ID is required</p>
//             )}
//           </div>

//           {loading ? (
//             <div className="text-center my-6">
//               <ClipLoader color="#3b82f6" />
//             </div>
//           ) : activeTab === "voters" ? (
//             <div className="mt-6">
//               <div className="flex justify-between items-center mb-4">
//                 <h3 className="text-lg font-semibold">
//                   Published Voters ({publishedVoters.length})
//                 </h3>
//               </div>

//               <Table
//                 data={publishedVoters}
//                 columns={[
//                   { Header: "Voter ID", accessor: "voterId" },
//                   { Header: "Name", accessor: "voterName" },
//                   { Header: "Status", accessor: "status" },
//                 ]}
//               />
//             </div>
//           ) : null}
//         </div>
//       </main>

//       {/* Voter Modals */}
//       <Modal
//         isOpen={!!modalType && voterModalConfig[modalType]}
//         onRequestClose={() => {
//           reset();
//           setModalType(null);
//         }}
//         className="bg-white p-6 max-w-md mx-auto mt-24 rounded shadow z-50"
//         overlayClassName="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-start"
//       >
//         {modalType && voterModalConfig[modalType] && (
//           <form
//             onSubmit={handleSubmit(voterModalConfig[modalType].onSubmit)}
//             className="space-y-4"
//           >
//             <h2 className="text-xl font-bold text-blue-700 mb-2">
//               {voterModalConfig[modalType].title}
//             </h2>

//             {voterModalConfig[modalType].fields.map((field) => (
//               <div key={field}>
//                 {field === "verificationStatus" ? (
//                   <select
//                     {...register(field, { required: true })}
//                     className="w-full p-2 border rounded"
//                   >
//                     <option value="">Select Status</option>
//                     <option value="Verified">Verified</option>
//                     <option value="Rejected">Rejected</option>
//                   </select>
//                 ) : (
//                   <input
//                     placeholder={field
//                       .replace(/([A-Z])/g, " $1")
//                       .replace(/^./, (str) => str.toUpperCase())}
//                     {...register(field, { required: true })}
//                     className="w-full p-2 border rounded"
//                   />
//                 )}
//                 {errors[field] && (
//                   <p className="text-red-500 text-sm">This field is required</p>
//                 )}
//               </div>
//             ))}

//             <button
//               type="submit"
//               className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
//             >
//               Submit
//             </button>
//           </form>
//         )}
//       </Modal>
//     </div>
//   );
// };

// export default VoterRegistrationPage;


// import React, { useState, useEffect } from "react";
// import { useForm } from "react-hook-form";
// import Modal from "react-modal";
// import { ToastContainer, toast } from "react-toastify";
// import { ClipLoader } from "react-spinners";
// import { useTable, useSortBy, useGlobalFilter } from "react-table";
// import "react-toastify/dist/ReactToastify.css";

// Modal.setAppElement("#root");

// const VoterRegistrationPage = () => {
//   const [loading, setLoading] = useState(false);
//   const [modalType, setModalType] = useState(null);
//   const [publishedVoters, setPublishedVoters] = useState([]);
//   const [currentElectionId, setCurrentElectionId] = useState("");
//   const [activeTab, setActiveTab] = useState("voters");
//   const [forceRefresh, setForceRefresh] = useState(false);

//   const {
//     register,
//     handleSubmit,
//     reset,
//     watch,
//     formState: { errors },
//   } = useForm();

//   const electionId = watch("electionId") || "";
//   const commissionerId = watch("commissionerId") || "";
//   const notify = (msg, type = "success") =>
//     toast[type](msg, { position: "top-right" });

//   const apiPost = async (url, body, successMsg) => {
//     setLoading(true);
//     try {
//       const res = await fetch(url, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(body),
//       });
//       const result = await res.json();
//       if (result.success) {
//         notify(successMsg || result.message);
//         return result;
//       } else {
//         notify(result.message || "Something went wrong", "error");
//         return null;
//       }
//     } catch (error) {
//       console.error("API call failed:", error);
//       notify("API call failed", "error");
//       return null;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchPublishedVoters = async () => {
//     if (!electionId) {
//       notify("Election ID is required", "error");
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await fetch(`/api/voters/${electionId}`);
//       if (!res.ok) {
//         throw new Error(`HTTP error! status: ${res.status}`);
//       }

//       const result = await res.json();
//       console.log("Fetched voters:", result);

//       if (result.success) {
//         // Transform the data to match frontend expectations
//         const formattedVoters = Array.isArray(result.data)
//           ? result.data.map((voter) => {
//               // Handle both direct voter objects and {Key, Record} format
//               const voterData = voter.Record || voter;
//               return {
//                 ...voterData,
//                 voterId: voter.Key || voterData.voterId,
//                 id: voter.Key || voterData.voterId, // Add unique id for React keys
//               };
//             })
//           : [];

//         setPublishedVoters(formattedVoters);
//         setCurrentElectionId(electionId);

//         if (formattedVoters.length > 0) {
//           notify(`Found ${formattedVoters.length} voters`, "success");
//         } else {
//           notify("No voters found for this election", "info");
//         }
//       } else {
//         notify(result.message || "Failed to fetch voters", "error");
//       }
//     } catch (error) {
//       console.error("Fetch error:", error);
//       notify(error.message || "Network error fetching voters", "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchVerifiedVoters = async () => {
//     if (!electionId) {
//       notify("Election ID is required", "error");
//       return [];
//     }

//     setLoading(true);
//     try {
//       const res = await fetch("/api/query-verified-voters", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ electionId }),
//       });

//       if (!res.ok) {
//         throw new Error(`HTTP error! status: ${res.status}`);
//       }

//       const result = await res.json();
//       if (result.success) {
//         return Array.isArray(result.data) ? result.data : [];
//       } else {
//         notify(result.message || "Failed to fetch verified voters", "error");
//         return [];
//       }
//     } catch (error) {
//       console.error("Error fetching verified voters:", error);
//       notify(error.message || "Error fetching verified voters", "error");
//       return [];
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handlePublishVoters = async (data) => {
//     const { electionId, commissionerId } = data;

//     if (!electionId || !commissionerId) {
//       notify("Election ID and Commissioner ID are required", "error");
//       return;
//     }

//     try {
//       setLoading(true);
//       notify("Preparing voter list for publishing...", "info");

//       // Get verified voters
//       const verifiedVoters = await fetchVerifiedVoters();
//       if (verifiedVoters.length === 0) {
//         notify("No verified voters found to publish", "warning");
//         return;
//       }

//       // Publish the voters
//       const publishRes = await fetch("/api/publish-voter-list", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           electionId,
//           commissionerId,
//           publishedVoterDetails: verifiedVoters.map((voter) => ({
//             voterId: voter.voterId,
//             voterName: voter.voterName,
//             status: voter.status,
//             electionId: voter.electionId,
//           })),
//         }),
//       });

//       const publishResult = await publishRes.json();

//       if (publishResult.success) {
//         notify("Voter list published successfully!", "success");
//         // Force refresh with a slight delay to ensure backend updates are ready
//         setTimeout(() => {
//           fetchPublishedVoters();
//           setForceRefresh((prev) => !prev); // Additional trigger to ensure update
//         }, 500);
//       } else {
//         notify(publishResult.message || "Failed to publish voters", "error");
//       }
//     } catch (error) {
//       console.error("Publish error:", error);
//       notify(`Publish failed: ${error.message}`, "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Table component
//   const Table = ({ data, columns }) => {
//     const tableInstance = useTable(
//       { columns, data },
//       useGlobalFilter,
//       useSortBy
//     );
//     const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
//       tableInstance;

//     return (
//       <table
//         {...getTableProps()}
//         className="w-full mt-4 border rounded bg-white text-sm shadow"
//       >
//         <thead className="bg-blue-100">
//           {headerGroups.map((headerGroup) => (
//             <tr {...headerGroup.getHeaderGroupProps()}>
//               {headerGroup.headers.map((column) => (
//                 <th
//                   {...column.getHeaderProps(column.getSortByToggleProps())}
//                   className="p-3 border-b text-left"
//                 >
//                   {column.render("Header")}
//                   <span>
//                     {column.isSorted ? (column.isSortedDesc ? " ↓" : " ↑") : ""}
//                   </span>
//                 </th>
//               ))}
//             </tr>
//           ))}
//         </thead>
//         <tbody {...getTableBodyProps()}>
//           {rows.length > 0 ? (
//             rows.map((row) => {
//               prepareRow(row);
//               return (
//                 <tr {...row.getRowProps()} className="hover:bg-gray-50">
//                   {row.cells.map((cell) => (
//                     <td {...cell.getCellProps()} className="p-2 border-b">
//                       {cell.render("Cell")}
//                     </td>
//                   ))}
//                 </tr>
//               );
//             })
//           ) : (
//             <tr>
//               <td
//                 colSpan={columns.length}
//                 className="p-4 text-center text-gray-500"
//               >
//                 No voters found
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     );
//   };

//   // Modal configurations
//   const voterModalConfig = {
//     registerVoter: {
//       title: "Register Voter",
//       onSubmit: (data) =>
//         apiPost("/api/register-voter", data, "Voter Registered!"),
//       fields: ["voterId", "voterName", "electionId"],
//     },
//     verifyVoter: {
//       title: "Verify Voter",
//       onSubmit: (data) => apiPost("/api/verify-voter", data, "Voter Verified!"),
//       fields: ["voterId", "electionId", "verificationStatus"],
//     },
//     completeVoterVerification: {
//       title: "Complete Voter Verification",
//       onSubmit: (data) =>
//         apiPost(
//           "/api/complete-voter-verification",
//           data,
//           "Voter Verification Completed!"
//         ),
//       fields: ["electionId"],
//     },
//     publishVoter: {
//       title: "Publish Voters",
//       onSubmit: handlePublishVoters,
//       fields: ["electionId", "commissionerId"],
//     },
//   };

//   useEffect(() => {
//     if (electionId && activeTab === "voters") {
//       fetchPublishedVoters();
//     }
//   }, [electionId, activeTab, forceRefresh]);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-blue-50 to-white flex">
//       <ToastContainer />
//       <aside className="w-72 bg-white border-r shadow hidden md:block">
//         <div className="p-6 text-xl font-extrabold text-indigo-700 border-b">
//           Voter Authority
//         </div>

//         <div className="flex border-b">
//           <button
//             onClick={() => setActiveTab("voters")}
//             className={`flex-1 py-2 text-sm font-medium ${
//               activeTab === "voters"
//                 ? "bg-blue-100 text-blue-700"
//                 : "text-gray-600"
//             }`}
//           >
//             Voters
//           </button>
//         </div>

//         {activeTab === "voters" && (
//           <nav className="p-4 space-y-2 text-sm">
//             <button
//               onClick={() => setModalType("registerVoter")}
//               className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
//             >
//               Register Voter
//             </button>
//             <button
//               onClick={() => setModalType("verifyVoter")}
//               className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
//             >
//               Verify Voter
//             </button>
//             <button
//               onClick={() => setModalType("completeVoterVerification")}
//               className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
//             >
//               Complete Verification
//             </button>
//             <button
//               onClick={() => setModalType("publishVoter")}
//               className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
//               disabled={!electionId}
//             >
//               Publish Voter List
//             </button>
//             <button
//               onClick={() => {
//                 if (!electionId) {
//                   notify("Please enter Election ID first", "warning");
//                   return;
//                 }
//                 fetchPublishedVoters();
//               }}
//               className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
//               disabled={!electionId}
//             >
//               {loading ? "Refreshing..." : "Refresh Voters"}
//             </button>
//           </nav>
//         )}
//       </aside>

//       <main className="flex-1 p-6">
//         <div className="bg-white p-6 rounded shadow-md">
//           <h1 className="text-2xl font-bold text-blue-800 mb-4">
//             {activeTab === "voters"
//               ? "Voter Registration"
//               : "Candidate Registration"}
//             {currentElectionId && ` - Election ${currentElectionId}`}
//           </h1>

//           <div className="mb-6">
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Election ID
//             </label>
//             <input
//               {...register("electionId", { required: true })}
//               className="w-full p-2 border rounded"
//               placeholder="Enter Election ID (e.g. E2025)"
//             />
//             {errors.electionId && (
//               <p className="text-red-500 text-sm">Election ID is required</p>
//             )}
//           </div>

//           {loading ? (
//             <div className="text-center my-6">
//               <ClipLoader color="#3b82f6" size={50} />
//               <p className="mt-2 text-gray-600">Loading voters...</p>
//             </div>
//           ) : activeTab === "voters" ? (
//             <div className="mt-6">
//               <div className="flex justify-between items-center mb-4">
//                 <h3 className="text-lg font-semibold">
//                   Published Voters ({publishedVoters.length})
//                 </h3>
//                 <button
//                   onClick={() => {
//                     console.log("Current voters:", publishedVoters);
//                     console.log("Current electionId:", electionId);
//                   }}
//                   className="px-3 py-1 bg-gray-200 rounded text-sm"
//                 >
//                   Debug
//                 </button>
//               </div>

//               <Table
//                 data={publishedVoters}
//                 columns={[
//                   { Header: "Voter ID", accessor: "voterId" },
//                   { Header: "Name", accessor: "voterName" },
//                   { Header: "Status", accessor: "status" },
//                 ]}
//               />
//             </div>
//           ) : null}
//         </div>
//       </main>

//       <Modal
//         isOpen={!!modalType && voterModalConfig[modalType]}
//         onRequestClose={() => {
//           reset();
//           setModalType(null);
//         }}
//         className="bg-white p-6 max-w-md mx-auto mt-24 rounded shadow z-50"
//         overlayClassName="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-start"
//       >
//         {modalType && voterModalConfig[modalType] && (
//           <form
//             onSubmit={handleSubmit(voterModalConfig[modalType].onSubmit)}
//             className="space-y-4"
//           >
//             <h2 className="text-xl font-bold text-blue-700 mb-2">
//               {voterModalConfig[modalType].title}
//             </h2>

//             {voterModalConfig[modalType].fields.map((field) => (
//               <div key={field}>
//                 {field === "verificationStatus" ? (
//                   <select
//                     {...register(field, { required: true })}
//                     className="w-full p-2 border rounded"
//                   >
//                     <option value="">Select Status</option>
//                     <option value="Verified">Verified</option>
//                     <option value="Rejected">Rejected</option>
//                   </select>
//                 ) : (
//                   <input
//                     placeholder={field
//                       .replace(/([A-Z])/g, " $1")
//                       .replace(/^./, (str) => str.toUpperCase())}
//                     {...register(field, { required: true })}
//                     className="w-full p-2 border rounded"
//                   />
//                 )}
//                 {errors[field] && (
//                   <p className="text-red-500 text-sm">This field is required</p>
//                 )}
//               </div>
//             ))}

//             <div className="flex justify-end space-x-2">
//               <button
//                 type="button"
//                 onClick={() => {
//                   reset();
//                   setModalType(null);
//                 }}
//                 className="px-4 py-2 border rounded text-gray-700 hover:bg-gray-100"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
//                 disabled={loading}
//               >
//                 {loading ? <ClipLoader size={18} color="#ffffff" /> : "Submit"}
//               </button>
//             </div>
//           </form>
//         )}
//       </Modal>
//     </div>
//   );
// };












import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import Modal from "react-modal";
import { ToastContainer, toast } from "react-toastify";
import { ClipLoader } from "react-spinners";
import { useTable, useSortBy, useGlobalFilter } from "react-table";
import "react-toastify/dist/ReactToastify.css";

Modal.setAppElement("#root");

const VoterRegistrationPage = () => {
  const [loading, setLoading] = useState(false);
  const [modalType, setModalType] = useState(null);
  const [publishedVoters, setPublishedVoters] = useState([]);
  const [currentElectionId, setCurrentElectionId] = useState("");
  const [activeTab, setActiveTab] = useState("voters");

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  const electionId = watch("electionId") || "";
  const commissionerId = watch("commissionerId") || "";

  const notify = (msg, type = "success") =>
    toast[type](msg, { position: "top-right" });

  const apiPost = async (url, body, successMsg) => {
    setLoading(true);
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const result = await res.json();
      if (result.success) {
        notify(successMsg || result.message);
        return result;
      } else {
        notify(result.message || "Something went wrong", "error");
        return null;
      }
    } catch (err) {
      console.error(err);
      notify("API call failed", "error");
    } finally {
      setLoading(false);
    }
  };

  const fetchPublishedVoters = async () => {
    if (!electionId) {
      notify("Election ID is required", "error");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/voters/${electionId}`);
      const result = await res.json();
      console.log("Fetched voters:", result);

      if (result.success) {
        const formattedVoters = result.data.map((voter) => ({
          ...(voter.Record || voter),
          voterId: voter.Key || voter.voterId,
        }));

        setPublishedVoters(formattedVoters);
        setCurrentElectionId(electionId);

        if (formattedVoters.length > 0) {
          notify(`Found ${formattedVoters.length} voters`, "success");
        } else {
          notify("No voters found for this election", "info");
        }
      } else {
        notify(result.message || "Failed to fetch voters", "error");
      }
    } catch (error) {
      console.error("Fetch error:", error);
      notify("Network error fetching voters", "error");
    } finally {
      setLoading(false);
    }
  };

  const fetchVerifiedVoters = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/query-verified-voters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ electionId }),
      });
      const result = await res.json();
      if (result.success) {
        return result.data;
      } else {
        notify("Failed to fetch verified voters", "error");
        return [];
      }
    } catch (err) {
      notify("Error fetching verified voters", "error");
      return [];
    } finally {
      setLoading(false);
    }
  };

  const handlePublishVoters = async (data) => {
    const { electionId, commissionerId } = data;

    if (!electionId || !commissionerId) {
      notify("Election ID and Commissioner ID are required", "error");
      return;
    }

    if (commissionerId.length < 3) {
      notify("Commissioner ID must be at least 3 characters", "error");
      return;
    }

    try {
      setLoading(true);
      notify("Fetching verified voters...", "info");

      const res = await fetch("/api/query-verified-voters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ electionId }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(
          errorData.message || `Failed to fetch voters (Status: ${res.status})`
        );
      }

      const result = await res.json();

      if (!result.success) {
        notify(result.message || "Failed to fetch voters", "error");
        return;
      }

      if (!result.data || result.data.length === 0) {
        notify("No verified voters found to publish", "warning");
        return;
      }

      const votersToPublish = result.data.map((voter) => ({
        voterId: voter.voterId,
        voterName: voter.voterName,
        status: voter.status,
        electionId: voter.electionId,
      }));

      const publishRes = await fetch("/api/publish-voter-list", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          electionId,
          commissionerId,
          publishedVoterDetails: votersToPublish,
        }),
      });

      const publishResult = await publishRes.json();

      if (publishResult.success) {
        notify("Voter list published successfully!", "success");
        await fetchPublishedVoters();
        reset();
      } else {
        notify(
          publishResult.message || `Publish failed: ${publishRes.statusText}`,
          "error"
        );
        if (publishResult.error) {
          console.error("Backend error details:", publishResult.error);
        }
      }
    } catch (error) {
      console.error("Publish error:", error);
      notify(`Publish failed: ${error.message}`, "error");
    } finally {
      setLoading(false);
    }
  };

  const Table = ({ data, columns }) => {
    const tableInstance = useTable({ columns, data }, useGlobalFilter, useSortBy);
    const {
      getTableProps,
      getTableBodyProps,
      headerGroups,
      rows,
      prepareRow,
    } = tableInstance;

    return (
      <table
        {...getTableProps()}
        className="w-full mt-4 border rounded bg-white text-sm shadow"
      >
        <thead className="bg-blue-100">
          {headerGroups.map((headerGroup) => (
            <tr {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map((column) => (
                <th
                  {...column.getHeaderProps(column.getSortByToggleProps())}
                  className="p-3 border-b text-left"
                >
                  {column.render("Header")}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody {...getTableBodyProps()}>
          {rows.length > 0 ? (
            rows.map((row) => {
              prepareRow(row);
              return (
                <tr {...row.getRowProps()} className="hover:bg-gray-50">
                  {row.cells.map((cell) => (
                    <td {...cell.getCellProps()} className="p-2 border-b">
                      {cell.render("Cell")}
                    </td>
                  ))}
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={columns.length} className="p-4 text-center text-gray-500">
                No records found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    );
  };

  const voterModalConfig = {
    registerVoter: {
      title: "Register Voter",
      onSubmit: (data) =>
        apiPost("/api/register-voter", data, "Voter Registered!"),
      fields: ["voterId", "voterName", "electionId"],
    },
    verifyVoter: {
      title: "Verify Voter",
      onSubmit: (data) => apiPost("/api/verify-voter", data, "Voter Verified!"),
      fields: ["voterId", "electionId", "verificationStatus"],
    },
    completeVoterVerification: {
      title: "Complete Voter Verification",
      onSubmit: (data) =>
        apiPost(
          "/api/complete-voter-verification",
          data,
          "Voter Verification Completed!"
        ),
      fields: ["electionId"],
    },
    publishVoter: {
      title: "Publish Voters",
      onSubmit: handlePublishVoters,
      fields: ["electionId", "commissionerId"],
    },
  };

  useEffect(() => {
    if (electionId && activeTab === "voters") {
      fetchPublishedVoters();
    }
  }, [electionId, activeTab]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-blue-50 to-white flex">
      <ToastContainer />
      <aside className="w-72 bg-white border-r shadow hidden md:block">
        <div className="p-6 text-xl font-extrabold text-indigo-700 border-b">
          Voter Authority
        </div>
        <div className="flex border-b">
          <button
            onClick={() => setActiveTab("voters")}
            className={`flex-1 py-2 text-sm font-medium ${
              activeTab === "voters" ? "bg-blue-100 text-blue-700" : "text-gray-600"
            }`}
          >
            Voters
          </button>
        </div>
        {activeTab === "voters" && (
          <nav className="p-4 space-y-2 text-sm">
            <button
              onClick={() => setModalType("registerVoter")}
              className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
            >
              Register Voter
            </button>
            <button
              onClick={() => setModalType("verifyVoter")}
              className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
            >
              Verify Voter
            </button>
            <button
              onClick={() => setModalType("completeVoterVerification")}
              className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
            >
              Complete Verification
            </button>
            <button
              onClick={() => setModalType("publishVoter")}
              className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
            >
              Publish Voter List
            </button>
            <button
              onClick={fetchPublishedVoters}
              className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
            >
              Refresh Voters
            </button>
          </nav>
        )}
      </aside>

      <main className="flex-1 p-6">
        <div className="bg-white p-6 rounded shadow-md">
          <h1 className="text-2xl font-bold text-blue-800 mb-4">
            Voter Registration {currentElectionId && `- Election ${currentElectionId}`}
          </h1>
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Election ID
            </label>
            <input
              {...register("electionId", { required: true })}
              className="w-full p-2 border rounded"
              placeholder="Enter Election ID (e.g. E2025)"
            />
            {errors.electionId && (
              <p className="text-red-500 text-sm">Election ID is required</p>
            )}
          </div>

          {loading ? (
            <div className="text-center my-6">
              <ClipLoader color="#3b82f6" />
            </div>
          ) : (
            <div className="mt-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">
                  Published Voters ({publishedVoters.length})
                </h3>
              </div>
              <Table
                data={publishedVoters}
                columns={[
                  { Header: "Voter ID", accessor: "voterId" },
                  { Header: "Name", accessor: "voterName" },
                  { Header: "Status", accessor: "status" },
                ]}
              />
            </div>
          )}
        </div>
      </main>

      <Modal
        isOpen={!!modalType && voterModalConfig[modalType]}
        onRequestClose={() => {
          reset();
          setModalType(null);
        }}
        className="bg-white p-6 max-w-md mx-auto mt-24 rounded shadow z-50"
        overlayClassName="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-start"
      >
        {modalType && voterModalConfig[modalType] && (
          <form
            onSubmit={handleSubmit(voterModalConfig[modalType].onSubmit)}
            className="space-y-4"
          >
            <h2 className="text-xl font-bold text-blue-700 mb-2">
              {voterModalConfig[modalType].title}
            </h2>
            {voterModalConfig[modalType].fields.map((field) => (
              <div key={field}>
                {field === "verificationStatus" ? (
                  <select
                    {...register(field, { required: true })}
                    className="w-full p-2 border rounded"
                  >
                    <option value="">Select Status</option>
                    <option value="Verified">Verified</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                ) : (
                  <input
                    placeholder={field
                      .replace(/([A-Z])/g, " $1")
                      .replace(/^./, (str) => str.toUpperCase())}
                    {...register(field, { required: true })}
                    className="w-full p-2 border rounded"
                  />
                )}
                {errors[field] && (
                  <p className="text-red-500 text-sm">This field is required</p>
                )}
              </div>
            ))}
            <button
              type="submit"
              className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
            >
              Submit
            </button>
          </form>
        )}
      </Modal>
    </div>
  );
};

export default VoterRegistrationPage;
