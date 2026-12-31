export const name="list-chevrons-down-up-duotone";
export const id="dl_408edb40eecd4a50970f";
export const url=new URL("../icons/delluna-arrows-chevrons/list-chevrons-down-up/list-chevrons-down-up-duotone.svg?v=35f859eefbc803ba9dd136d1aa49f6185da7227675b01e1bdb740060dbcd62bd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
