export const name="battery-medium-duotone";
export const id="dl_ec76e9e6ee0b403f87e1";
export const url=new URL("../icons/mobile/battery/battery-medium/battery-medium-duotone.svg?v=48cd883da741ec9e5525ea2414f3e9ddb1b1bf898be463d5f539891fc87a7ac7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
