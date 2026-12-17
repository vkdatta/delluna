export const name="wifi-exclamation-duotone";
export const id="dl_ac9f0766eb004e29920c";
export const url=new URL("../icons/wifi-icons/wifi-exclamation/wifi-exclamation-duotone.svg?v=72a53027242788c3653f3df4a8f4cfddd3f304bedf299ec0dd55233bcd3e01cb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
