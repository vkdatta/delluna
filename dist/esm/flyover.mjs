export const name="flyover";
export const id="dl_e959df080d4acc78ee38";
export const url=new URL("../icons/transport/traffic-roads-fuel/flyover/flyover.svg?v=497277a7e6a82d8d310da0af8f6b4f1db26080189d15b3aba49a47e4d92f0db7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
