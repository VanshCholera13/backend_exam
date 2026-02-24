const express = require('express');
const app = express();
const routeUser = require('./routes/users.routes');
const routerTicket = require('./routes/ticket.routes');
const routerComments = require('./routes/comments.routes');

app.use(express.json());
app.use("/users", routeUser);
app.use("/tickets", routerTicket);
app.use("/comments", routerComments);

app.listen(1304, () => {
  console.log('Server is running on port 1304');
});