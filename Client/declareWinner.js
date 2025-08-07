const { clientApplication } = require("./client");

let userClient = new clientApplication();
userClient
  .submitTxn(
    "auditor",
    "autochannel",
    "Vote-Contract",
    "VotingContract",
    "invokeTxn",
    "",
    "declareWinner",
    "Election-05",
    "Commissioner1"
  )
  .then((result) => {
    console.log(new TextDecoder().decode(result));
    console.log("Winner Declared");
  });
