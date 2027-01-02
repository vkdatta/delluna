export const name="massage-fill";
export const id="dl_c12c660f5da83c7430c4";
export const url=new URL("../icons/health-medical/fitness-wellness/massage/massage-fill.svg?v=d23bfed277162d34656abd78693f43c70af54c2502fd6c1bb836b4f297a22a54",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
