export const name="motion-mode-fill";
export const id="dl_3aad130d78f235420027";
export const url=new URL("../icons/ui/display-theme/motion-mode/motion-mode-fill.svg?v=04ba0a458093adbfb4bbcf765c0806d13eaf2acefbd89159d2a44644a4791a30",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
