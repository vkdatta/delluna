export const name="right-panel-close";
export const id="dl_8a823a22a516030d402b";
export const url=new URL("../icons/ui/layout-panels/right-panel-close/right-panel-close.svg?v=64c59602e4ca581343140b24574e2cdb9f7938dba6a9e563a7e2a08185aa61fd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
