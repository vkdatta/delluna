export const name="arrow-up-narrow-wide";
export const id="dl_b6adf2fa1b2e480aa29b";
export const url=new URL("../icons/arrows/straight/arrow-up-narrow-wide/arrow-up-narrow-wide.svg?v=87642bb52768d282ef2cf5646612b0925ae8c16841ea423dad5f5d043cb12792",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
