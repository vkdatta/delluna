export const name="bowl-steam-duotone";
export const id="dl_9747f93412e44fd49008";
export const url=new URL("../icons/food-drink/food/bowl-steam/bowl-steam-duotone.svg?v=b4ff871513e6c6162ccb76b42611d86532238ba47f774b442ef669429bb81319",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
