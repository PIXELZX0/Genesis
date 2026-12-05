// Lazy boundary: CLI startup only needs undici when an env proxy is configured.
export { ensureGlobalUndiciEnvProxyDispatcher } from "./undici-global-dispatcher.js";
