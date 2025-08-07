const express = require("express");
const router = express.Router();
const { clientApplication } = require("./client");

router.post("/readelection", async (req, res) => {
  try {
    const { electionId } = req.body;
    if (!electionId) {
      return res.status(400).json({
        success: false,
        message: "Election ID is required",
      });
    }

    let userClient = new clientApplication();
    let election = await userClient.submitTxn(
      "electionmanagement",
      "autochannel",
      "Vote-Contract",
      "VotingContract",
      "queryTxn",
      "",
      "getElectionData",
      electionId
    );

    const data = new TextDecoder().decode(election);
    const value = JSON.parse(data);

    res.status(200).json({
      success: true,
      message: "Election data read successfully!",
      data: { value },
    });
  } catch (error) {
    console.error("Error reading election:", error);
    res.status(500).json({
      success: false,
      message: "Please check the Election ID!",
      data: { error: error.message },
    });
  }
});

router.post("/declareelection", async (req, res) => {
  try {
    const { electionId, commissionerName, electionName, startDate, endDate, description } =
      req.body;

    if (
      !electionId ||
      !commissionerName ||
      !electionName ||
      !startDate ||
      !endDate ||
      !description
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    let userClient = new clientApplication();

    const result = await userClient.submitTxn(
      "electionmanagement",
      "autochannel",
      "Vote-Contract",
      "VotingContract",
      "invokeTxn",
      "",
      "declareElection",
      electionId,
      commissionerName,
      electionName,
      startDate, 
      endDate,
      description
    );

    res.status(201).json({
      success: true,
      message: "Election declared successfully!",
      data: { result },
    });
  } catch (error) {
    console.error("Error declaring  election:", error);
    res.status(500).json({
      success: false,
      message: "Please check the Election ID!",
      data: { error: error.message },
    });
  }
});

router.post("/read-candidate", async (req, res) => {
  try {
    const { candidateId } = req.body;

    if (!candidateId) {
      return res.status(400).json({
        success: false,
        message: "Candidate ID is required",
      });
    }

    const userClient = new clientApplication();
    const candidate = await userClient.submitTxn(
      "voterregistrationauthority",
      "autochannel",
      "Vote-Contract",
      "VotingContract",
      "queryTxn",
      "",
      "getCandidateData",
      candidateId
    );

    if (!candidate) {
      return res.status(404).json({
        success: false,
        message: "Candidate data not found.",
      });
    }

    try {
      const decodedData = new TextDecoder().decode(candidate);
      const parsedData = JSON.parse(decodedData);

      return res.status(200).json({
        success: true,
        message: "Candidate data retrieved successfully!",
        data: { value: parsedData },
      });
    } catch (err) {
      console.error("Error decoding or parsing candidate data:", err);
      return res.status(500).json({
        success: false,
        message: "Error decoding or parsing candidate data.",
      });
    }
  } catch (error) {
    console.error("Error reading candidate data:", error);
    return res.status(500).json({
      success: false,
      message: "An error occurred while fetching candidate data.",
      error: error.message,
    });
  }
});



router.post("/register-candidate", async (req, res) => {
  try {
    const {
      candidateId,
      candidateName,
      electionId,
    
    } = req.body;

    if (
      !candidateId ||
      !candidateName ||
      !electionId 
     
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    let userClient = new clientApplication();

    const result = await userClient.submitTxn(
      "voterregistrationauthority",
      "autochannel",
      "Vote-Contract",
      "VotingContract",
      "invokeTxn",
      "",
      "candidateRegistration",
      candidateId,
      candidateName,
      electionId
      
    );

    res.status(201).json({
      success: true,
      message: "Registered successfully!",
      data: { result },
    });
  } catch (error) {
    console.error("Error registering:", error);
    res.status(500).json({
      success: false,
      message: "Please check the ID!",
      data: { error: error.message },
    });
  }
});

router.post("/read-verifiedcandidate", async (req, res) => {
  try {
    const { candidateId } = req.body;
    if (!candidateId) {
      return res.status(400).json({
        success: false,
        message: "ID is required",
      });
    }

    let userClient = new clientApplication();
    let election = await userClient.submitTxn(
      "voterregistrationauthority",
      "autochannel",
      "Vote-Contract",
      "VotingContract",
      "queryTxn",
      "",
      "getVerifiedCandidates",
      candidateId
    );

    const data = new TextDecoder().decode(candidate);
    const value = JSON.parse(data);

    res.status(200).json({
      success: true,
      message: "data read successfully!",
      data: { value },
    });
  } catch (error) {
    console.error("Error reading :", error);
    res.status(500).json({
      success: false,
      message: "Please check the ID!",
      data: { error: error.message },
    });
  }
});

router.post("/verify-candidate", async (req, res) => {
  try {
    const { candidateId, electionId, verificationStatus } = req.body;

    if (!candidateId || !electionId || !verificationStatus) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    let userClient = new clientApplication();

    const result = await userClient.submitTxn(
      "voterregistrationauthority",
      "autochannel",
      "Vote-Contract",
      "VotingContract",
      "invokeTxn",
      "",
      "verifyCandidateApplication",
      candidateId,   
      electionId,
      verificationStatus
    );

    res.status(201).json({
      success: true,
      message: "Registered successfully!",
      data: { result },
    });
  } catch (error) {
    console.error("Error registering:", error);
    res.status(500).json({
      success: false,
      message: "Please check the ID!",
      data: { error: error.message },
    });
  }
});
router.post("/complete-candidate-verification", async (req, res) => {
  try {
    const { electionId } = req.body;

    if (!electionId) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    let userClient = new clientApplication();

    const result = await userClient.submitTxn(
      "voterregistrationauthority",
      "autochannel",
      "Vote-Contract",
      "VotingContract",
      "invokeTxn",
      "",
      "completeCandidateVerification",

      electionId
    );

    res.status(201).json({
      success: true,
      message: "Candidate Verification Completed!",
      data: { result },
    });
  } catch (error) {
    console.error("Error completing the verification :", error);
    res.status(500).json({
      success: false,
      message: "Please check the ID!",
      data: { error: error.message },
    });
  }
});

router.post("/publish-candidate-list", async (req, res) => {
  try {
    const { electionId, commissionerId, publishedCandidateDetails } = req.body;

    if (!electionId || !commissionerId) {
      return res.status(400).json({
        success: false,
        message: "Election ID and Commissioner ID are required",
      });
    }

    let verifiedCandidates = [];
       const userClient = new clientApplication();
if (publishedCandidateDetails && publishedCandidateDetails.length > 0) {
  verifiedCandidates = publishedCandidateDetails;
} else {
  const queryResult = await userClient.submitTxn(
    "voterregistrationauthority",
    "autochannel",
    "Vote-Contract",
    "VotingContract",
    "queryTxn",
    "",
    "queryCandidatesByElection",
    electionId
  );

  const decoded = new TextDecoder().decode(queryResult);
  const allCandidates = JSON.parse(decoded);
  verifiedCandidates = allCandidates
    .map((c) => c.Record)
    .filter((c) => String(c.status).toLowerCase() === "verified");

  console.log("Verified Candidates:", verifiedCandidates);
}


    if (verifiedCandidates.length === 0) {
      return res.status(404).json({
        success: false,
        message: `No verified candidates found for election ${electionId}`,
      });
    }

    const publishResult = await userClient.submitTxn(
      "voterregistrationauthority",
      "autochannel",
      "Vote-Contract",
      "VotingContract",
      "invokeTxn",
      "",
      "publishCandidateList",
      electionId,
      commissionerId,
      JSON.stringify(verifiedCandidates)
    );

    res.status(200).json({
      success: true,
      message: "Verified candidate list published successfully!",
      publishedCount: verifiedCandidates.length,
      data: new TextDecoder().decode(publishResult),
    });
  } catch (error) {
    console.error("❌ Error publishing candidate list:", error);
    res.status(500).json({
      success: false,
      message: "Failed to publish candidate list",
      error: error.message,
    });
  }
});


router.get("/candidates/:electionId", async (req, res) => {
  try {
    const { electionId } = req.params;
    console.log(`Fetching candidates for election: ${electionId}`);

    if (!electionId) {
      return res.status(400).json({
        success: false,
        message: "Election ID is required",
      });
    }

    const userClient = new clientApplication();

    const result = await userClient.submitTxn(
      "voterregistrationauthority",
      "autochannel",
      "Vote-Contract",
      "VotingContract",
      "queryTxn",
      "",
      "queryCandidatesByElection",
      electionId
    );

    console.log("Raw blockchain response:", result);

    // Improved decoding with error handling
    let candidates = [];
    try {
      const decoded = new TextDecoder().decode(result);
      candidates = JSON.parse(decoded);

      // Transform data to match frontend expectations
      candidates = candidates.map((candidate) => {
        // Handle both direct candidate objects and {Key, Record} format
        const record = candidate.Record || candidate;
        return {
          candidateId: record.candidateId,
          candidateName: record.candidateName,
          status: record.status,
          electionId: record.electionId,
          // Include other relevant fields
          ...record,
        };
      });

      console.log("Processed candidates:", candidates);
    } catch (parseError) {
      console.error("Error parsing candidate data:", parseError);
      return res.status(500).json({
        success: false,
        message: "Error processing candidate data",
        error: parseError.message,
      });
    }

    res.status(200).json({
      success: true,
      message: `Candidates for election ${electionId} fetched successfully`,
      total: candidates.length,
      data: candidates,
      debug: {
        rawData: result,
        parsedCount: candidates.length,
      },
    });
  } catch (error) {
    console.error("Error fetching candidates:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch candidate list",
      error: error.message,
      stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
    });
  }
});
router.post("/query-verified-candidates", async (req, res) => {
  const { electionId } = req.body;

  if (!electionId) {
    return res.status(400).json({
      success: false,
      message: "Election ID is required",
    });
  }

  try {
    const userClient = new clientApplication();
    const result = await userClient.submitTxn(
      "voterregistrationauthority",
      "autochannel",
      "Vote-Contract",
      "VotingContract",
      "queryTxn",
      "",
      "queryCandidatesByElection",
      electionId
    );

    const decoded = new TextDecoder().decode(result);
    console.log("Raw candidates data:", decoded); // Debug log

    let allCandidates;
    try {
      allCandidates = JSON.parse(decoded);
      if (!Array.isArray(allCandidates)) {
        allCandidates = [];
      }
    } catch (e) {
      console.error("Parsing error:", e);
      allCandidates = [];
    }

    console.log("All candidates:", allCandidates); // Debug log

    // Case-insensitive verification check
    const verified = allCandidates.filter(
      (c) => c.status && String(c.status).toLowerCase() === "verified"
    );

    console.log("Verified candidates:", verified); // Debug log

    return res.status(200).json({
      success: true,
      data: verified,
      debug: {
        totalCandidates: allCandidates.length,
        verifiedCount: verified.length,
      },
    });
  } catch (error) {
    console.error("Full error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch verified candidates",
      error: error.message,
    });
  }
});

router.post("/register-voter", async (req, res) => {
  try {
    const { electionId, voterId, voterName } = req.body;

    if (!electionId || !voterId || !voterName) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const userClient = new clientApplication();
    const result = await userClient.submitTxn(
      "voterregistrationauthority",
      "autochannel",
      "Vote-Contract",
      "VotingContract",
      "invokeTxn",
      "",
      "voterRegistration",
      electionId,
      voterId,
      voterName
    );

    res.status(200).json({
      success: true,
      message: "Voter registered successfully!",
      data: { result },
    });
  } catch (error) {
    console.error("Error registering voter:", error);
    res.status(500).json({
      success: false,
      message: "Voter registration failed!",
      data: { error: error.message },
    });
  }
});

router.post("/verify-voter", async (req, res) => {
  try {
    const { voterId, electionId, verificationStatus } = req.body;

    if (!voterId || !electionId || !verificationStatus) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const userClient = new clientApplication();
    const result = await userClient.submitTxn(
      "voterregistrationauthority",
      "autochannel",
      "Vote-Contract",
      "VotingContract",
      "invokeTxn",
      "",
      "verifyVoter",
      voterId,
      electionId,
      verificationStatus
    );

    res.status(200).json({
      success: true,
      message: "Voter verified successfully!",
      data: { result },
    });
  } catch (error) {
    console.error("Error verifying voter:", error);
    res.status(500).json({
      success: false,
      message: "Voter verification failed!",
      data: { error: error.message },
    });
  }
});

router.post("/complete-voter-verification", async (req, res) => {
  try {
    const { electionId } = req.body;

    if (!electionId) {
      return res.status(400).json({
        success: false,
        message: "Election ID is required",
      });
    }

    const userClient = new clientApplication();
    const result = await userClient.submitTxn(
      "voterregistrationauthority",
      "autochannel",
      "Vote-Contract",
      "VotingContract",
      "invokeTxn",
      "",
      "completeVotersVerification",
      electionId
    );

    res.status(200).json({
      success: true,
      message: "Voter verification completed successfully!",
      data: { result },
    });
  } catch (error) {
    console.error("Error completing voter verification:", error);
    res.status(500).json({
      success: false,
      message: "Voter verification failed!",
      data: { error: error.message },
    });
  }
});



router.post("/publish-voter-list", async (req, res) => {
  try {
    const { electionId, commissionerId, publishedVoterDetails } = req.body;

    if (!electionId || !commissionerId) {
      return res.status(400).json({
        success: false,
        message: "Election ID and Commissioner ID are required",
      });
    }

    const userClient = new clientApplication();
    let verifiedVoters = [];

    // Use provided data if available
    if (publishedVoterDetails && publishedVoterDetails.length > 0) {
      verifiedVoters = publishedVoterDetails.filter(
        (v) => v.status && String(v.status).toLowerCase() === "verified"
      );
    } else {
      // Else fetch from blockchain
      const queryResult = await userClient.submitTxn(
        "voterregistrationauthority",
        "autochannel",
        "Vote-Contract",
        "VotingContract",
        "queryTxn",
        "",
        "queryVotersByElection",
        electionId
      );

      const decoded = new TextDecoder().decode(queryResult);
      console.log("✅ Decoded Voter Data:", decoded); 
      const allVoters = JSON.parse(decoded);

      verifiedVoters = allVoters
        .map((v) => v.Record || v)
        .filter(
          (v) => v.status && String(v.status).toLowerCase() === "verified"
        );
    }

    if (verifiedVoters.length === 0) {
      return res.status(404).json({
        success: false,
        message: `No verified voters found for election ${electionId}`,
      });
    }

    const result = await userClient.submitTxn(
      "voterregistrationauthority",
      "autochannel",
      "Vote-Contract",
      "VotingContract",
      "invokeTxn",
      "",
      "publishVoterList",
      electionId,
      commissionerId,
      JSON.stringify(verifiedVoters)
    );

    const decodedResponse = new TextDecoder().decode(result);
    console.log("✅ Decoded Voter Data:", decodedResponse); 

    return res.status(200).json({
      success: true,
      message: "Verified voter list published successfully!",
      publishedCount: verifiedVoters.length,
      data: decodedResponse,
    });
  } catch (error) {
    console.error("❌ Error publishing voter list:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to publish voter list",
      error: error.message,
      stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
    });
  }
});


router.post("/query-verified-voters", async (req, res) => {
  try {
    const { electionId } = req.body;

    if (!electionId) {
      return res.status(400).json({
        success: false,
        message: "Election ID is required",
      });
    }

    const userClient = new clientApplication();
    const result = await userClient.submitTxn(
      "voterregistrationauthority",
      "autochannel",
      "Vote-Contract",
      "VotingContract",
      "queryTxn",
      "",
      "queryVotersByElection",
      electionId
    );

    const response = JSON.parse(new TextDecoder().decode(result));
     console.log("✅ Decoded Voter Data:", response); 
    const verifiedVoters = response
      .map((v) => v.Record || v)
      .filter((v) => v.status && String(v.status).toLowerCase() === "verified");

    return res.status(200).json({
      success: true,
      message: "Verified voters fetched successfully",
      data: verifiedVoters,
    });
  } catch (error) {
    console.error("Error fetching verified voters:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Example backend route
router.get("/voters/:electionId", async (req, res) => {
  try {
    const { electionId } = req.params;
    const result = await userClient.submitTxn(
      "voterregistrationauthority",
    "autochannel",
    "Vote-Contract",
    "VotingContract",
    "queryTxn", // Read-only call
    "",
    "queryVotersByElection", // Newly added function
    electionId
  
    );
    
    const decoded = new TextDecoder().decode(result);
    const voters = JSON.parse(decoded);
    
    // Format the response
    const formattedVoters = voters.map(voter => ({
      ...(voter.Record || voter),
      voterId: voter.Key || voter.voterId
    }));

    res.json({
      success: true,
      data: formattedVoters
    });
  } catch (error) {
    // ... error handling ...
  }
});
router.post("/open-voting", async (req, res) => {
  try {
    const { electionId } = req.body;

    if (!electionId) {
      return res.status(400).json({
        success: false,
        message: "Election ID is required",
      });
    }

    const userClient = new clientApplication();
    const result = await userClient.submitTxn(
      "voterregistrationauthority",
      "autochannel",
      "Vote-Contract",
      "VotingContract",
      "invokeTxn",
      "",
      "openVoting",
      electionId
    );

    res.status(200).json({
      success: true,
      message: "Voting opened successfully!",
      data: { result },
    });
  } catch (error) {
    console.error("Error opening voting:", error);
    res.status(500).json({
      success: false,
      message: "Voting open failed!",
      data: { error: error.message },
    });
  }
});

router.post("/cast-vote", async (req, res) => {
  try {
    const { voteId, voterId, candidateId, electionId } = req.body;

    if (!voteId || !voterId || !candidateId || !electionId) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const userClient = new clientApplication();
    const result = await userClient.submitTxn(
      "voterregistrationauthority",
      "autochannel",
      "Vote-Contract",
      "VotingContract",
      "invokeTxn",
      "",
      "castVotes",
      voteId,
      voterId,
      candidateId,
      electionId
    );

    res.status(200).json({
      success: true,
      message: "Vote cast successfully!",
      data: { result },
    });
  } catch (error) {
    console.error("Error casting vote:", error);
    res.status(500).json({
      success: false,
      message: "Vote casting failed!",
      data: { error: error.message },
    });
  }
});
router.post("/end-voting", async (req, res) => {
  try {
    const { electionId } = req.body;

    if (!electionId) {
      return res.status(400).json({
        success: false,
        message: "Election ID is required",
      });
    }

    const userClient = new clientApplication();
    const result = await userClient.submitTxn(
      "voterregistrationauthority",
      "autochannel",
      "Vote-Contract",
      "VotingContract",
      "invokeTxn",
      "",
      "endVoting",
      electionId
    );

    res.status(200).json({
      success: true,
      message: "Voting ended successfully!",
      data: { result },
    });
  } catch (error) {
    console.error("Error ending voting:", error);
    res.status(500).json({
      success: false,
      message: "Voting end failed!",
      data: { error: error.message },
    });
  }
});

router.post("/declare-winner", async (req, res) => {
  try {
    const { electionId, commissionerId } = req.body;

    if (!electionId || !commissionerId) {
      return res.status(400).json({
        success: false,
        message: "Election ID and Commissioner ID are required",
      });
    }

    const userClient = new clientApplication();
    const result = await userClient.submitTxn(
      "auditor",
      "autochannel",
      "Vote-Contract",
      "VotingContract",
      "invokeTxn",
      "",
      "declareWinner",
      electionId,
      commissionerId
    );

    res.status(200).json({
      success: true,
      message: "Winner declared successfully!",
      data: { result },
    });
  } catch (error) {
    console.error("Error declaring winner:", error);
    res.status(500).json({
      success: false,
      message: "Winner declaration failed!",
      data: { error: error.message },
    });
  }
});


module.exports = router;
