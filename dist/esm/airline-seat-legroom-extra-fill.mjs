export const name="airline-seat-legroom-extra-fill";
export const id="dl_2ea5eef4dd60f37bde04";
export const url=new URL("../icons/icons/airline-seat-legroom-extra/airline-seat-legroom-extra-fill.svg?v=b2da5469dd26d29d7f44106c958f34e27f3cb287b907fead7ac2fd611801fe6f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
