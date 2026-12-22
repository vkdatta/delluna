export const name="do-not-step";
export const id="dl_0e9d2ea3f0efee35caa5";
export const url=new URL("../icons/ui/status-alerts/do-not-step/do-not-step.svg?v=689c1eab98e035a5c6cee13329728b1cd40c278a55f788f861437d2b16df92f7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
