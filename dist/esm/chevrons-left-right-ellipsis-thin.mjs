export const name="chevrons-left-right-ellipsis-thin";
export const id="dl_d1e18b06e21e42d0a930";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-left-right-ellipsis/chevrons-left-right-ellipsis-thin.svg?v=c7400437061c89d3bb595795e1db7b3f31a5601a6d5f235276141887378b8cd7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
