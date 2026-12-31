export const name="range-hood";
export const id="dl_119b86cde1c90d6a58ba";
export const url=new URL("../icons/smart-home/appliances-kitchen/range-hood/range-hood.svg?v=db4fcb5704260fea71ff035b59bf22077da4a26c9c75313ebb6fa159447e908e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
