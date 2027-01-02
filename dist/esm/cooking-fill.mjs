export const name="cooking-fill";
export const id="dl_5e3729dfa8ca16c16f0c";
export const url=new URL("../icons/smart-home/appliances-kitchen/cooking/cooking-fill.svg?v=0a51966665806e7f33985153703b14eebfd3814e8b1fd245c69387330b32b62b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
