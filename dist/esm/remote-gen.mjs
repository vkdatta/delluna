export const name="remote-gen";
export const id="dl_b1268fc81c5a89828efa";
export const url=new URL("../icons/devices/computers/remote-gen/remote-gen.svg?v=469c6060dee482975ad8ae3bea68d683e75779d58411e0ffb197d8a4b15dbb0d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
