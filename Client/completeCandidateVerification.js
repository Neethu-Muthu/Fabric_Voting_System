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
    "completeCandidateVerification",
    "Election-05"
  )
  .then((result) => {
    console.log(new TextDecoder().decode(result));
    console.log("Election Declared Successfully");
  });
