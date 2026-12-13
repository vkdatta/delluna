export const name="bell-bold";
export const id="dl_7e3b896a7bef4fe7ac1a";
export const url=new URL("../icons/ui/status-alerts/bell/bell-bold.svg?v=5e63a3fb68acd80f4fe9c7478c2c9f8b175999b4da6393a45195211e6504fd1b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
