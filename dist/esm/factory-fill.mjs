export const name="factory-fill";
export const id="dl_d2f412e63c074e108d0d";
export const url=new URL("../icons/maps-places/buildings/factory/factory-fill.svg?v=e370a3f063dc7825f65f1d980a77822489fcb2673d3da991d30034df4e47cd10",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
