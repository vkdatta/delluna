export const name="list-chevrons-up-down-fill";
export const id="dl_e202259ddacf43028807";
export const url=new URL("../icons/delluna-arrows-chevrons/list-chevrons-up-down/list-chevrons-up-down-fill.svg?v=c98595fd9f05bc882c7288e641b4881fa6e6dc2abde16930818bbcd737089b6f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
