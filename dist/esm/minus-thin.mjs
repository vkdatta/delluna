export const name="minus-thin";
export const id="dl_6f890dfca2fb46c09436";
export const url=new URL("../icons/math/operators/minus/minus-thin.svg?v=fcb7b6f4e31e37f746de1df1c0518ad464d7ea0bade487e60281678dba938ba5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
