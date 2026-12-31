export const name="disco-ball-light";
export const id="dl_c7dba6f76f014df4977f";
export const url=new URL("../icons/leisure/entertainment-celebration/disco-ball/disco-ball-light.svg?v=2eeb6ade3cf361326f4e920e55f727f4db91be8a9fc2975302403037e8b961f5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
