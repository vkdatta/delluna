export const name="minus-circle-thin";
export const id="dl_10d9b88294214d6196b4";
export const url=new URL("../icons/math/operators/minus-circle/minus-circle-thin.svg?v=9b15cf327a2a9ab64da1e06986a656dd175797ebbf859da08c588e2906b5b3ca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
