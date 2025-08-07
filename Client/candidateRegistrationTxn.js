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
    "candidateRegistration",
    "Candidate-105",
    "Candidate105",
    "Election-05"
     )
  .then((result) => {
    console.log(new TextDecoder().decode(result));
    console.log("Candidate Registered Successfully");
  });
