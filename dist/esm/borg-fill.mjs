export const name="borg-fill";
export const id="dl_5e78f7a85620010e6a58";
export const url=new URL("../icons/misc/other/borg/borg-fill.svg?v=05d7369a63fd3a66727b248104093ce297692b48b06d61750634f67dcc1cfb8a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
