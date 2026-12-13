export const name="flip-horizontal-fill";
export const id="dl_8079800abe014e3885c8";
export const url=new URL("../icons/arrows/swap-sync/flip-horizontal/flip-horizontal-fill.svg?v=19770850bea3a0f1b8e56bc77b60da3f002e8a0d69d20c18122b01fd8cc0e409",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
