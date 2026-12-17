export const name="cell-signal-x-thin";
export const id="dl_789c35baea1f47978471";
export const url=new URL("../icons/mobile/cellular-signal/cell-signal-x/cell-signal-x-thin.svg?v=df5051ef62f710409cebdc3ae57e7d4c49efe39830c008b16963cf1e47ba1db0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
