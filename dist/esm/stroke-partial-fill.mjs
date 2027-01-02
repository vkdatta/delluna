export const name="stroke-partial-fill";
export const id="dl_91976525a0e336f545b6";
export const url=new URL("../icons/health-medical/anatomy-specialties/stroke-partial/stroke-partial-fill.svg?v=ae99bf68fc1acc852d8a564f49e1380c8fe3887e91b9f9fc5901b4e01966c17b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
