export const name="list-chevrons-down-up-bold";
export const id="dl_30cdd06e022344cbb058";
export const url=new URL("../icons/delluna-arrows-chevrons/list-chevrons-down-up/list-chevrons-down-up-bold.svg?v=ccce4d7549de330b218e7a9e8751bff1b1a979b13f49198d5fc7d89a258ae384",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
