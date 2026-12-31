export const name="flip-horizontal-thin";
export const id="dl_a11e61dbfc7447829163";
export const url=new URL("../icons/arrows/swap-sync/flip-horizontal/flip-horizontal-thin.svg?v=2b7b7b75d6efe619c7ae5fcfc91bf452fa407b0ee2b9c03786d7c9ae82115ade",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
