export const name="oven-thin";
export const id="dl_2c7ee2d1a2044dcf8083";
export const url=new URL("../icons/smart-home/appliances-kitchen/oven/oven-thin.svg?v=437563538c067d66119ff17923c6c99f3efac39cafecb25ef1bb30a808da7af6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
