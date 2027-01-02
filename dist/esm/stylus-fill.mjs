export const name="stylus-fill";
export const id="dl_a820be851d36292abac1";
export const url=new URL("../icons/drawing-design/drawing-tools/stylus/stylus-fill.svg?v=a0f308ddec49a9532f60bba3ca57e2dad4fe3137ba23dab91e2aee7dd57eb865",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
