export const name="keyboard-external-input";
export const id="dl_b60636235b6b559d6328";
export const url=new URL("../icons/devices/computers/keyboard-external-input/keyboard-external-input.svg?v=0db073ba93c99b5f81ff2a48b7139978837bb95b1052ce06bedcea4fa7bc7e13",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
