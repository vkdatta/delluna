export const name="eyes-thin";
export const id="dl_d4efa106e1fe45cd9f10";
export const url=new URL("../icons/ui/visibility/eyes/eyes-thin.svg?v=a193e963ca1450d890513cb427fe87c636959e23de7fda2a9b7758bdfd2c9506",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
