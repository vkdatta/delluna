export const name="battery-vertical-high-duotone";
export const id="dl_e57ef3c6e12040338720";
export const url=new URL("../icons/mobile/battery/battery-vertical-high/battery-vertical-high-duotone.svg?v=6c7d9b421fc55bbc1e0eddd98743f96cbadd3125776b493e76eeb089ea0adfdd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
