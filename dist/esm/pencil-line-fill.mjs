export const name="pencil-line-fill";
export const id="dl_a439538d5fac4512bc9e";
export const url=new URL("../icons/drawing-design/drawing-tools/pencil-line/pencil-line-fill.svg?v=e91cf3971819b34c75c3e69c2c701cafccc265123f950e9f8bbdc08f3406155c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
