// import React, { useState, useEffect } from "react";
// import { useForm } from "react-hook-form";
// import Modal from "react-modal";
// import { ToastContainer, toast } from "react-toastify";
// import { ClipLoader } from "react-spinners";
// import { useTable, useSortBy, useGlobalFilter } from "react-table";
// import "react-toastify/dist/ReactToastify.css";

// Modal.setAppElement("#root");

// const VoterRegistrationAuthorityPage = () => {
//   const [loading, setLoading] = useState(false);
//   const [modalType, setModalType] = useState(null);
//   const [publishedCandidates, setPublishedCandidates] = useState([]);
//   const [publishedVoters, setPublishedVoters] = useState([]);
//   const [resultMessage, setResultMessage] = useState(null);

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
//         setResultMessage(result.message);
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

//   const fetchTableData = async (url, setter) => {
//     setLoading(true);
//     try {
//       const res = await fetch(`${url}?electionId=${electionId}`);
//       const result = await res.json();
//       if (result.success) setter(result.data);
//       else notify(result.message, "error");
//     } catch {
//       notify("Fetch failed", "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchVerifiedCandidates = async () => {
//     setLoading(true);
//     try {
//       const res = await fetch("/api/query-verified-candidates", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ electionId }),
//       });
//       const result = await res.json();
//       if (result.success) {
//         return result.data;
//       } else {
//         notify("Failed to fetch verified candidates", "error");
//         return [];
//       }
//     } catch (err) {
//       notify("Error fetching verified candidates", "error");
//       return [];
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handlePublishCandidates = async () => {
//     const candidates = await fetchVerifiedCandidates();
//     if (!electionId || !commissionerId) {
//       notify("Election ID and Commissioner ID are required", "error");
//       return;
//     }
//     if (candidates.length === 0) return;
//     apiPost(
//       "/api/publish-candidate-list",
//       {
//         electionId,
//         commissionerId,
//         publishedCandidateDetails: candidates,
//       },
//       "Candidate List Published!"
//     );
//   };

//   const Table = ({ data, columns }) => {
//     const tableInstance = useTable(
//       { data, columns },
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
//               {headerGroup.headers.map((col) => (
//                 <th
//                   {...col.getHeaderProps(col.getSortByToggleProps())}
//                   className="p-3 border-b text-left"
//                 >
//                   {col.render("Header")}
//                 </th>
//               ))}
//             </tr>
//           ))}
//         </thead>
//         <tbody {...getTableBodyProps()}>
//           {rows.map((row) => {
//             prepareRow(row);
//             return (
//               <tr {...row.getRowProps()} className="hover:bg-gray-50">
//                 {row.cells.map((cell) => (
//                   <td {...cell.getCellProps()} className="p-2 border-b">
//                     {cell.render("Cell")}
//                   </td>
//                 ))}
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>
//     );
//   };

//   const modalConfig = {
//     registerCandidate: {
//       title: "Register Candidate",
//       onSubmit: (data) =>
//         apiPost("/api/register-candidate", data, "Candidate Registered!"),
//       fields: ["candidateId", "candidateName", "electionId"],
//     },
//     registerVoter: {
//       title: "Register Voter",
//       onSubmit: (data) =>
//         apiPost("/api/register-voter", data, "Voter Registered!"),
//       fields: ["voterId", "voterName", "electionId"],
//     },
//     verifyVoter: {
//       title: "Verify Voter",
//       onSubmit: (data) => apiPost("/api/verify-voter", data, "Voter Verified!"),
//       fields: ["voterId", "verificationStatus", "electionId"],
//     },
//     verifyCandidate: {
//       title: "Verify Candidate",
//       onSubmit: (data) =>
//         apiPost("/api/verify-candidate", data, "Candidate Verified!"),
//       fields: ["candidateId", "electionId", "verificationStatus"],
//     },
//     completeCandidateVerification: {
//       title: "Complete Candidate Verification",
//       onSubmit: (data) =>
//         apiPost(
//           "/api/complete-candidate-verification",
//           data,
//           "Candidate Verification Completed!"
//         ),
//       fields: ["electionId"],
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
//     openVoting: {
//       title: "Open Voting",
//       onSubmit: (data) => apiPost("/api/open-voting", data, "Voting Opened!"),
//       fields: ["electionId"],
//     },
//     endVoting: {
//       title: "End Voting",
//       onSubmit: (data) => apiPost("/api/end-voting", data, "Voting Ended!"),
//       fields: ["electionId"],
//     },
//     castVote: {
//       title: "Cast Vote",
//       onSubmit: (data) =>
//         apiPost("/api/cast-vote", data, "Vote Cast Successfully!"),
//       fields: ["voteId", "voterId", "candidateId", "electionId"],
//     },
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-blue-50 to-white flex">
//       <ToastContainer />
//       <aside className="w-72 bg-white border-r shadow hidden md:block">
//         <div className="p-6 text-xl font-extrabold text-indigo-700 border-b">
//           Voter Authority
//         </div>
//         <nav className="p-4 space-y-2 text-sm">
//           {Object.keys(modalConfig).map((key) => (
//             <button
//               key={key}
//               onClick={() => setModalType(key)}
//               className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
//             >
//               {modalConfig[key].title}
//             </button>
//           ))}
//           <button
//             onClick={() =>
//               apiPost("/api/complete-voter-verification", { electionId })
//             }
//             className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
//           >
//             Complete Verification
//           </button>
//           <button
//             onClick={() =>
//               apiPost("/api/publish-candidate-list", { electionId })
//             }
//             className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
//           >
//             Publish Candidates
//           </button>
//           <button
//             onClick={() => apiPost("/api/publish-voters", { electionId })}
//             className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
//           >
//             Publish Voters
//           </button>
//           <button
//             onClick={() =>
//               fetchTableData(
//                 "/api/get-published-candidates",
//                 setPublishedCandidates
//               )
//             }
//             className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
//           >
//             View Candidates
//           </button>
//           <button
//             onClick={() =>
//               fetchTableData("/api/get-published-voters", setPublishedVoters)
//             }
//             className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
//           >
//             View Voters
//           </button>
//         </nav>
//       </aside>

//       <main className="flex-1 p-6">
//         <div className="bg-white p-6 rounded shadow-md">
//           <h1 className="text-2xl font-bold text-blue-800 mb-2">
//             Voter Registration Authority
//           </h1>
//           <p className="text-sm text-gray-600 mb-4">
//             Current Election ID: <strong>{electionId}</strong>
//           </p>

//           {loading && (
//             <div className="text-center my-6">
//               <ClipLoader color="#3b82f6" />
//             </div>
//           )}

//           {resultMessage && (
//             <div className="bg-green-100 text-green-800 p-3 rounded mt-4">
//               {resultMessage}
//             </div>
//           )}

//           {publishedCandidates.length > 0 && (
//             <div className="mt-6">
//               <h3 className="text-lg font-semibold mb-2">
//                 Published Candidates
//               </h3>
//               <Table
//                 data={publishedCandidates}
//                 columns={[
//                   { Header: "Candidate ID", accessor: "candidateId" },
//                   { Header: "Name", accessor: "candidateName" },
//                 ]}
//               />
//             </div>
//           )}

//           {publishedVoters.length > 0 && (
//             <div className="mt-6">
//               <h3 className="text-lg font-semibold mb-2">Published Voters</h3>
//               <Table
//                 data={publishedVoters}
//                 columns={[
//                   { Header: "Voter ID", accessor: "voterId" },
//                   { Header: "Name", accessor: "voterName" },
//                 ]}
//               />
//             </div>
//           )}
//         </div>
//       </main>

//       <Modal
//         isOpen={!!modalType}
//         onRequestClose={() => {
//           reset();
//           setModalType(null);
//         }}
//         className="bg-white p-6 max-w-md mx-auto mt-24 rounded shadow z-50"
//         overlayClassName="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-start"
//       >
//         {modalType && (
//           <form
//             onSubmit={handleSubmit(modalConfig[modalType].onSubmit)}
//             className="space-y-4"
//           >
//             <h2 className="text-xl font-bold text-blue-700 mb-2">
//               {modalConfig[modalType].title}
//             </h2>
//             {modalConfig[modalType].fields.map((field) => (
//               <div key={field}>
//                 <input
//                   placeholder={field}
//                   {...register(field, { required: true })}
//                   className="w-full p-2 border rounded"
//                 />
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

// export default VoterRegistrationAuthorityPage;

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import Modal from "react-modal";
import { ToastContainer, toast } from "react-toastify";
import { ClipLoader } from "react-spinners";
import { useTable, useSortBy, useGlobalFilter } from "react-table";
import "react-toastify/dist/ReactToastify.css";

Modal.setAppElement("#root");

const VoterRegistrationAuthorityPage = () => {
  const [loading, setLoading] = useState(false);
  const [modalType, setModalType] = useState(null);
  const [publishedCandidates, setPublishedCandidates] = useState([]);
  const [resultMessage, setResultMessage] = useState(null);
  const [currentElectionId, setCurrentElectionId] = useState("");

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
        setResultMessage(result.message);
        return result;
      } else {
        notify(result.message || "Something went wrong", "error");
        return null;
      }
    } catch {
      notify("API call failed", "error");
    } finally {
      setLoading(false);
    }
  };

  const fetchPublishedCandidates = async (electionIdToFetch = electionId) => {
    if (!electionIdToFetch) {
      notify("Election ID is required", "error");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/candidates/${electionIdToFetch}`);
      const result = await res.json();
      console.log("Fetched candidates:", result); // Debug log

      if (result.success) {
        setPublishedCandidates(result.data || []);
        setCurrentElectionId(electionIdToFetch);
        if (result.data?.length > 0) {
          notify(`Found ${result.data.length} candidates`, "success");
        }
      } else {
        notify(result.message || "Failed to fetch candidates", "error");
      }
    } catch (error) {
      console.error("Fetch error:", error);
      notify("Network error fetching candidates", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (electionId) {
      fetchPublishedCandidates();
    }
  }, [electionId]);

  const Table = ({ data, columns }) => {
    const tableInstance = useTable(
      { columns, data },
      useGlobalFilter,
      useSortBy
    );
    const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
      tableInstance;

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
              <td
                colSpan={columns.length}
                className="p-4 text-center text-gray-500"
              >
                No candidates found for this election
              </td>
            </tr>
          )}
        </tbody>
      </table>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-blue-50 to-white flex">
      <ToastContainer />
      <aside className="w-72 bg-white border-r shadow hidden md:block">
        <div className="p-6 text-xl font-extrabold text-indigo-700 border-b">
          Voter Authority
        </div>
        <nav className="p-4 space-y-2 text-sm">
          <button
            onClick={() => setModalType("registerCandidate")}
            className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
          >
            Register Candidate
          </button>
          <button
            onClick={() => setModalType("verifyCandidate")}
            className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
          >
            Verify Candidate
          </button>
          <button
            onClick={() => setModalType("completeCandidateVerification")}
            className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
          >
            Complete Verification
          </button>
          <button
            onClick={() => setModalType("publishCandidate")}
            className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
          >
            Publish Candidates
          </button>
          <button
            onClick={() => fetchPublishedCandidates()}
            className="block w-full text-left p-2 bg-blue-50 rounded hover:bg-indigo-100"
          >
            Refresh Candidates
          </button>
        </nav>
      </aside>

      <main className="flex-1 p-6">
        <div className="bg-white p-6 rounded shadow-md">
          <h1 className="text-2xl font-bold text-blue-800 mb-4">
            Voter Registration Authority
            {currentElectionId && ` - Election ${currentElectionId}`}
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
                  Published Candidates ({publishedCandidates.length})
                </h3>
              </div>

              <Table
                data={publishedCandidates}
                columns={[
                  { Header: "Candidate ID", accessor: "candidateId" },
                  { Header: "Name", accessor: "candidateName" },
                  { Header: "Status", accessor: "status" },
                ]}
              />
            </div>
          )}
        </div>
      </main>

      {/* Modal for various actions */}
      <Modal
        isOpen={!!modalType}
        onRequestClose={() => {
          reset();
          setModalType(null);
        }}
        className="bg-white p-6 max-w-md mx-auto mt-24 rounded shadow z-50"
        overlayClassName="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-start"
      >
        {modalType === "registerCandidate" && (
          <form
            onSubmit={handleSubmit((data) =>
              apiPost("/api/register-candidate", data, "Candidate Registered!")
            )}
            className="space-y-4"
          >
            <h2 className="text-xl font-bold text-blue-700 mb-2">
              Register Candidate
            </h2>
            <input
              placeholder="Candidate ID"
              {...register("candidateId", { required: true })}
              className="w-full p-2 border rounded"
            />
            <input
              placeholder="Candidate Name"
              {...register("candidateName", { required: true })}
              className="w-full p-2 border rounded"
            />
            <input
              placeholder="Election ID"
              {...register("electionId", { required: true })}
              className="w-full p-2 border rounded"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
            >
              Register
            </button>
          </form>
        )}

        {modalType === "verifyCandidate" && (
          <form
            onSubmit={handleSubmit((data) =>
              apiPost("/api/verify-candidate", data, "Candidate Verified!")
            )}
            className="space-y-4"
          >
            <h2 className="text-xl font-bold text-blue-700 mb-2">
              Verify Candidate
            </h2>
            <input
              placeholder="Candidate ID"
              {...register("candidateId", { required: true })}
              className="w-full p-2 border rounded"
            />
            <input
              placeholder="Election ID"
              {...register("electionId", { required: true })}
              className="w-full p-2 border rounded"
            />
            <select
              {...register("verificationStatus", { required: true })}
              className="w-full p-2 border rounded"
            >
              <option value="">Select Status</option>
              <option value="Verified">Verified</option>
              <option value="Rejected">Rejected</option>
            </select>
            <button
              type="submit"
              className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
            >
              Verify
            </button>
          </form>
        )}

        {modalType === "completeCandidateVerification" && (
          <form
            onSubmit={handleSubmit((data) =>
              apiPost(
                "/api/complete-candidate-verification",
                data,
                "Candidate Verification Completed!"
              )
            )}
            className="space-y-4"
          >
            <h2 className="text-xl font-bold text-blue-700 mb-2">
              Complete Candidate Verification
            </h2>
            <input
              placeholder="Election ID"
              {...register("electionId", { required: true })}
              className="w-full p-2 border rounded"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
            >
              Complete Verification
            </button>
          </form>
        )}

        {modalType === "publishCandidate" && (
          <form
            onSubmit={handleSubmit((data) => {
              console.log("Publishing candidates with data:", data); 
              apiPost(
                "/api/publish-candidate-list",
                data,
                "Candidates Published!"
              );
            })}
            className="space-y-4"
          >
            <h2 className="text-xl font-bold text-blue-700 mb-2">
              Publish Candidates
            </h2>
            <input
              placeholder="Election ID"
              {...register("electionId", { required: true })}
              className="w-full p-2 border rounded"
            />
            <input
              placeholder="Commissioner ID"
              {...register("commissionerId", { required: true })}
              className="w-full p-2 border rounded"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
            >
              Publish
            </button>
          </form>
        )}
      </Modal>
    </div>
  );
};

export default VoterRegistrationAuthorityPage;