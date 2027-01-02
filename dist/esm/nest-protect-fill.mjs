export const name="nest-protect-fill";
export const id="dl_a5cfa0c6030d74eb3167";
export const url=new URL("../icons/smart-home/nest-devices/nest-protect/nest-protect-fill.svg?v=c073f7f75b60e7834a0227b4af38bcd42b633b7db1feaa43d4f87463828ed693",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
