export const name="panel";
export const id="dl_c9a8402e442a46d78be0";
export const url=new URL("../icons/ui/layout-panels/panel/panel.svg?v=071fcb70c080436ac6bf4c4c62f6c0349a94ec5ed1db1643335e5835cf09e3f8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
