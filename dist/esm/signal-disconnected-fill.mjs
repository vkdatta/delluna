export const name="signal-disconnected-fill";
export const id="dl_203bc5e40a90a5995013";
export const url=new URL("../icons/mobile/cellular-signal/signal-disconnected/signal-disconnected-fill.svg?v=02512288beeb46d2e70a1be380b76076770b7687a6a1b7bfbe0b322200978a3b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
