export const name="door-open-fill-2";
export const id="dl_c58bec393dd90064bf74";
export const url=new URL("../icons/smart-home/doors-windows-furniture/door_open/door-open-fill-2/door-open-fill-2.svg?v=288ec789ad3c7e9c35a43131f4bef7c28ecf84360a65cf9961c602c17006a96c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
