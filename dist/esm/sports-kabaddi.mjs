export const name="sports-kabaddi";
export const id="dl_581701f36e672ec897b2";
export const url=new URL("../icons/leisure/sports/sports-kabaddi/sports-kabaddi.svg?v=ee6231483cb0dddda82033864f7103dbf26ed5fef768a3039463deae3f33a22a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
