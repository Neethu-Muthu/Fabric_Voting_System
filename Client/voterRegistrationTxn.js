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
    "voterRegistration",
    "Election-05",
    "Voter-005",
    "Voter-005"
  )
  .then((result) => {
    console.log(new TextDecoder().decode(result));
    console.log("Voters Registered Successfully");
  });
