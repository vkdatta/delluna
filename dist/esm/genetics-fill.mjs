export const name="genetics-fill";
export const id="dl_d5a64a99034991531a25";
export const url=new URL("../icons/health-medical/science-lab/genetics/genetics-fill.svg?v=637a34fb1d520f19c288d9347951aecabaf47acba733b3bb0c7a7b948d10596e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
