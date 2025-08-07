let profile = {
  electionmanagement: {
    cryptoPath:
      "../../AutomobileNetwork/organizations/peerOrganizations/electionmanagement.voting",
    keyDirectoryPath:
      "../../AutomobileNetwork/organizations/peerOrganizations/electionmanagement.voting/users/User1@electionmanagement.voting/msp/keystore/",
    certPath:
      "../../AutomobileNetwork/organizations/peerOrganizations/electionmanagement.voting/users/User1@electionmanagement.voting/msp/signcerts/cert.pem",
    tlsCertPath:
      "../../AutomobileNetwork/organizations/peerOrganizations/electionmanagement.voting/peers/peer0.electionmanagement.voting/tls/ca.crt",
    peerEndpoint: "localhost:7051",
    peerHostAlias: "peer0.electionmanagement.voting",
    mspId: "electionmanagementMSP",
  },
  voterregistrationauthority: {
    cryptoPath:
      "../../AutomobileNetwork/organizations/peerOrganizations/voterregistrationauthority.voting",
    keyDirectoryPath:
      "../../AutomobileNetwork/organizations/peerOrganizations/voterregistrationauthority.voting/users/User1@voterregistrationauthority.voting/msp/keystore/",
    certPath:
      "../../AutomobileNetwork/organizations/peerOrganizations/voterregistrationauthority.voting/users/User1@voterregistrationauthority.voting/msp/signcerts/cert.pem",
    tlsCertPath:
      "../../AutomobileNetwork/organizations/peerOrganizations/voterregistrationauthority.voting/peers/peer0.voterregistrationauthority.voting/tls/ca.crt",
    peerEndpoint: "localhost:9051",
    peerHostAlias: "peer0.voterregistrationauthority.voting",
    mspId: "voterregistrationauthorityMSP",
  },
  auditor: {
    cryptoPath:
      "../../AutomobileNetwork/organizations/peerOrganizations/auditor.voting",
    keyDirectoryPath:
      "../../AutomobileNetwork/organizations/peerOrganizations/auditor.voting/users/User1@auditor.voting/msp/keystore/",
    certPath:
      "../../AutomobileNetwork/organizations/peerOrganizations/auditor.voting/users/User1@auditor.voting/msp/signcerts/cert.pem",
    tlsCertPath:
      "../../AutomobileNetwork/organizations/peerOrganizations/auditor.voting/peers/peer0.auditor.voting/tls/ca.crt",
    peerEndpoint: "localhost:11051",
    peerHostAlias: "peer0.auditor.voting",
    mspId: "auditorMSP",
  },
};
module.exports = { profile };
