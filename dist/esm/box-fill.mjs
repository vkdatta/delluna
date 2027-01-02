export const name="box-fill";
export const id="dl_334511f31a2f6eb3ecff";
export const url=new URL("../icons/ui/layout-panels/box/box-fill.svg?v=bbd2c007d6aae1b65e24d9acd3de7e99282fa471ac0f6c9d35b8982bb1814e22",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
