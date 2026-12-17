export const name="caret-left-light";
export const id="dl_b3d71319528441c9aaa3";
export const url=new URL("../icons/arrows/chevrons-carets/caret-left/caret-left-light.svg?v=bb62f6e4bbe3839b94d03f02c6fc82ae9e87bfb2f4ed76530fc51172a2c00709",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
