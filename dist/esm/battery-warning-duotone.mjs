export const name="battery-warning-duotone";
export const id="dl_97344ba70021446f85df";
export const url=new URL("../icons/mobile/battery/battery-warning/battery-warning-duotone.svg?v=265b6d485a4584349e878a69818ca758f4a8f97f187a3a15a6a6b166846b6225",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
