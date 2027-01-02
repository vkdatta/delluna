export const name="widgets";
export const id="dl_c899d8652bb3a94db584";
export const url=new URL("../icons/mobile/apps/widgets/widgets.svg?v=192d7ee8da433972ee5ac05735d117c9a36c373b7fc0eab708bb3f3ec94bb62c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
