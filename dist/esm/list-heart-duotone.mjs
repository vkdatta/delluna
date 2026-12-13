export const name="list-heart-duotone";
export const id="dl_8091256ea5d545bca344";
export const url=new URL("../icons/text-editing/lists/list-heart/list-heart-duotone.svg?v=e40439cd45da2bff64cff2aca47e2f89a9d84dd41d538027781c98f24000cd29",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
