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
    "readVotersCount"
  )
  .then((result) => {
    console.log(new TextDecoder().decode(result));
    // console.log("Order successfully created")
  });
