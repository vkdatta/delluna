export const name="battery-vertical-full";
export const id="dl_2b0f40cf80294679878f";
export const url=new URL("../icons/mobile/battery/battery-vertical-full/battery-vertical-full.svg?v=f25b180ca7f8eb418a5b6ddee299d9f5ccfe145543f2fa72df556ed73e7198bb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
