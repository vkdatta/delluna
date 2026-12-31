export const name="layout-fill";
export const id="dl_9e167180049c42978fc5";
export const url=new URL("../icons/ui/layout-panels/layout/layout-fill.svg?v=56fcdfd673bc6fa51940957e9ea9b5609858193402bcf5ff0b02a278bbed540f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
