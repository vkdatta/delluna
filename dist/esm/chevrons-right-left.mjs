export const name="chevrons-right-left";
export const id="dl_05275c933dfc4370b152";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-right-left/chevrons-right-left.svg?v=906ea6cbff46a4cd010f7f21aeafa45da266cbfd16be8b386b4fe9cc29fbc68d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
