export const name="family-history-fill";
export const id="dl_cff2eb4b42384c79653c";
export const url=new URL("../icons/people/groups-community/family-history/family-history-fill.svg?v=60730879759baa68d3642ff898902e6a26251297a4fc554850037e03acdbe340",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
