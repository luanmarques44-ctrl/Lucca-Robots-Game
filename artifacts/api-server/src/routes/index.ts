import { Router, type IRouter } from "express";
import coopRouter from "./coop";
import healthRouter from "./health";

const router: IRouter = Router();

router.use(healthRouter);
router.use(coopRouter);

export default router;
