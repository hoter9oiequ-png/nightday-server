const { PeerServer } = require('peer');
const port = process.env.PORT || 9000;
PeerServer({
  port: port,
  path: '/nightday',
  allow_discovery: false,
  proxied: true
});
console.log('NIGHTDAY Peer Server running on port ' + port);
