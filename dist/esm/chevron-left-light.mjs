export const name="chevron-left-light";
export const id="dl_9df993c0cb5c435982de";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-left/chevron-left-light.svg?v=b6d42297306271c9ce6de15fbcda704cbe412dd4215d658b33c0c7445d09589d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
