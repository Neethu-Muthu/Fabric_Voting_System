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
    "verifyVoter",
    "Voter-005",
    "Election-05",
    "Verified"
    )
  .then((result) => {
    console.log(new TextDecoder().decode(result));
    console.log("Voter Verified Successfully");
  });
