export const name="airplane-taxiing-duotone";
export const id="dl_bdbadb67b0444dcf8c34";
export const url=new URL("../icons/transport/air-sea/airplane-taxiing/airplane-taxiing-duotone.svg?v=54a6067e1dfff4bc34af576ee18c51b254daa0e5bb53f687b0595d55f872f486",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
