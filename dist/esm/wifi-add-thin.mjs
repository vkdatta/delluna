export const name="wifi-add-thin";
export const id="dl_09537f3a6f5b45e291af";
export const url=new URL("../icons/wifi-icons/wifi-add/wifi-add-thin.svg?v=80ace7c4e20311a5b3e8b1b972156d0be7df3f3abf698b31cafc3efa3249a341",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
