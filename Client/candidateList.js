const { clientApplication } = require("./client");

let userClient = new clientApplication();

// Define electionId and commissionerId
const electionId = "Election-05";
const commissionerId = "Commission1";

// STEP 1: Fetch all candidates
userClient
  .submitTxn(
    "voterregistrationauthority",
    "autochannel",
    "Vote-Contract",
    "VotingContract",
    "queryTxn",
    "",
    "queryCandidatesByElection",
    electionId
  )
  .then((result) => {
    const decodedString = new TextDecoder().decode(result);
    const allCandidates = JSON.parse(decodedString);

    const verifiedCandidates = allCandidates.filter(
      (c) => c.status === "Verified"
    );

    return userClient.submitTxn(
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
  })
  .then((result) => {
    console.log("✅ Candidate List Published");
    console.log(new TextDecoder().decode(result));
  })
  .catch(console.error);
