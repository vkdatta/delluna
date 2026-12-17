export const name="arrow-circle-up";
export const id="dl_c12e5b3ed3f44690830a";
export const url=new URL("../icons/arrows/in-circle-square/arrow-circle-up/arrow-circle-up.svg?v=6c1aaac8b3f72b760bb5e9c887e0e2b676fc62c3a66c38ce39d48b30da897a46",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
