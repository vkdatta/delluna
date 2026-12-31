export const name="brackets-round-thin";
export const id="dl_9094f072c93242a9a6e8";
export const url=new URL("../icons/text-editing/formatting/brackets-round/brackets-round-thin.svg?v=5bae6910b68c453fc096e374036c862c2f07b55a3068961752132af41ca4e30b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
