export const name="heart-break-thin";
export const id="dl_607f14b6cc4a4e5ea339";
export const url=new URL("../icons/symbols/ratings-favorites/heart-break/heart-break-thin.svg?v=0660af07c069674e3c56d901441d4a3f2baf0670ba9726b2c26edff9981b8e57",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
