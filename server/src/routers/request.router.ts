import { Router } from "express";
import requestController from "../controllers/request.controller.ts";
import tokenService from "../services/token.service.ts";

const requestRouter = Router();

requestRouter.use(tokenService.authenticateToken);
requestRouter.get('/user', requestController.getUserRequests);
requestRouter.post('/', requestController.createRequest);
requestRouter.get('/:id', requestController.getRequestById);
requestRouter.get('/', requestController.getAllRequests);
requestRouter.get('/status/:status', requestController.getRequestsByStatus);
requestRouter.patch('/:id/status', requestController.updateRequestStatus);
requestRouter.delete('/:id', requestController.deleteRequest);

export default requestRouter;