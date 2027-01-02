export const name="sports-martial-arts-fill";
export const id="dl_4d2d08a63f7fc321b852";
export const url=new URL("../icons/health-medical/fitness-wellness/sports-martial-arts/sports-martial-arts-fill.svg?v=b6f0e4718ddad0ccb9a985d1366c0b851b54978a5c2da78c16fa721a404e5992",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
