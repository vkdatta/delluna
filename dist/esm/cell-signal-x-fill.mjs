export const name="cell-signal-x-fill";
export const id="dl_2a624254ec794b5c83fb";
export const url=new URL("../icons/mobile/cellular-signal/cell-signal-x/cell-signal-x-fill.svg?v=edbbb5f60174dbbd3afbe89020297c227387cedee9cd42068e558b6a66c5c809",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
