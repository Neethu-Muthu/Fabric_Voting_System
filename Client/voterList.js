const { clientApplication } = require("./client");

let userClient = new clientApplication();
const electionId = "Election-05";
const commissionerId = "Commissioner1";

userClient
  .submitTxn(
    "voterregistrationauthority",
    "autochannel",
    "Vote-Contract",
    "VotingContract",
    "queryTxn", // Read-only call
    "",
    "queryVotersByElection", // Newly added function
    electionId
  )
  .then((result) => {
    // Decode and parse result
    const decoded = new TextDecoder().decode(result);
    const allVoters = JSON.parse(decoded);

    // Filter only Verified voters
    const verifiedVoters = allVoters.filter((v) => v.status === "Verified");

    // Submit publishVoterList with verified voters
    return userClient.submitTxn(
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
  })
  .then((publishResult) => {
    console.log("✅ Voter List Published:");
    console.log(new TextDecoder().decode(publishResult));
  })
  .catch((error) => {
    console.error("❌ Error during publishing voter list:", error);
  });
