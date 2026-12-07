// One ID per build. Pages embed it; /version.json serves it uncached so old copies can notice they're stale.
export const BUILD_ID = String(Date.now());
