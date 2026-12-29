export const name="airline-seat-legroom-extra-fill";
export const id="dl_2ea5eef4dd60f37bde04";
export const url=new URL("../icons/icons/airline-seat-legroom-extra/airline-seat-legroom-extra-fill.svg?v=4f80954ca081fdf0bfbb4993b28b121e0892293fea05f26c1f3fa9a6642d9319",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
