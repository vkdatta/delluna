export const name="app-badging";
export const id="dl_1e2e2c7a14431b513ea5";
export const url=new URL("../icons/mobile/apps/app-badging/app-badging.svg?v=24ef23968f52b07a3f4eb656984924d89e571eaa647b62c8e651afdcdbd56786",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
