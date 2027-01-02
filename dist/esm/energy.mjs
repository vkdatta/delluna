export const name="energy";
export const id="dl_246b49de02df52af23d9";
export const url=new URL("../icons/tools-energy/power-electricity/energy/energy.svg?v=f9d2a389bc0fa3f46c84a7a64e29d27cd8046536cfdd15727aa3a2d7163236e8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
