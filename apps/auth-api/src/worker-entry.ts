import startHandler from "@tanstack/solid-start/server-entry";
import "./router";
import { refuseCommercialRequests } from "./server/commercial-requests";
import { createWorkerHandler } from "./server/worker-handler";

export { HostState } from "./server/host-state-object";

export default createWorkerHandler(refuseCommercialRequests(startHandler.fetch));
