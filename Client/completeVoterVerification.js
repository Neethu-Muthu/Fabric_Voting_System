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
    "completeVotersVerification",
    "Election-05"
     )
  .then((result) => {
    console.log(new TextDecoder().decode(result));
    console.log(" Voter Verification Successfully Completed");
  });
