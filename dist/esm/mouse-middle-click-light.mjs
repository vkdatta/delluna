export const name="mouse-middle-click-light";
export const id="dl_a228d5de742f47238fb6";
export const url=new URL("../icons/devices/computers/mouse-middle-click/mouse-middle-click-light.svg?v=527725651c99ba7f3a642fedb623a704eb6a2600ea41d29d3cbe73ff24bc4bbb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
