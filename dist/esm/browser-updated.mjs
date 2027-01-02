export const name="browser-updated";
export const id="dl_690e865caa4943461e8e";
export const url=new URL("../icons/ui/windows-tabs/browser-updated/browser-updated.svg?v=e2038fe22df55b99316d8688c68b4fb7ca47fd5b259541dc700fc7057905d2c8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
