import { createServer, IncomingMessage, Server, ServerResponse, } from 'http';
import { routeHnadler } from './routes/route';
import config from './config';

const server: Server = createServer((req: IncomingMessage, res: ServerResponse) => {
    routeHnadler(req, res)

});

server.listen(config.port, () => {
    console.log(`Server is running on port ${config.port}`);
});


