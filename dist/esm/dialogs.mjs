export const name="dialogs";
export const id="dl_fee58e61dc68e143dc99";
export const url=new URL("../icons/ui/layout-panels/dialogs/dialogs.svg?v=13db9667335f1b18bc8464e80f4001bd0365a32bc19d49a4a13b12d5e7490b0c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
