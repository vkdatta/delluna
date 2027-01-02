export const name="hand-pointing-duotone";
export const id="dl_55c25ea545354f21812a";
export const url=new URL("../icons/people/hands-gestures/hand-pointing/hand-pointing-duotone.svg?v=4f3415c51b4939ebfe02a2268893366185811af504e4157c16e47b30087c83e4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
