export const name="keyboard-hide";
export const id="dl_d455764787e775073620";
export const url=new URL("../icons/devices/computers/keyboard-hide/keyboard-hide.svg?v=c781be680939191f05da54046096f3b070090a36fef27d5a74e4352e4106c4ef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
