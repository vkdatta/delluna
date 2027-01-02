export const name="mobile-fill";
export const id="dl_7b9b8774aed918bf809d";
export const url=new URL("../icons/mobile/phone/mobile/mobile-fill.svg?v=363209ec8c663d839d66eed227ebc19aa5229d5d3bc8928d267861467bdb139d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
