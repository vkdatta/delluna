export const name="airplane-tilt-light";
export const id="dl_1c228784838147e9b066";
export const url=new URL("../icons/transport/air-sea/airplane-tilt/airplane-tilt-light.svg?v=c79ef14eae9de7439afde3b15eabe03ef035d38f0567da1c30db7d03b278e901",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
