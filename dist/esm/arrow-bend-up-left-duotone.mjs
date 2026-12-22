export const name="arrow-bend-up-left-duotone";
export const id="dl_cb69ab442b1646e0a625";
export const url=new URL("../icons/arrows/straight/arrow-bend-up-left/arrow-bend-up-left-duotone.svg?v=5efd29be25a9a7f18a0686433edadeea6ae28a20f7faa918ca1f8ab48ac64bed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
