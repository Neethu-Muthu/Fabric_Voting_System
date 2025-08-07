const { clientApplication } = require("./client");

let userClient = new clientApplication();
userClient
  .submitTxn(
    "voterregistrationauthority",
    "autochannel",
    "Vote-Contract",
    "VotingContract",
    "invokeTxn",
    "",
    "castVotes",
    "Vote-005",
    "Voter-005",
    "Candidate-105",
    "Election-05"
  )
  .then((result) => {
    console.log(new TextDecoder().decode(result));
    console.log("Voted Successfully");
  });
