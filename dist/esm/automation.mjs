export const name="automation";
export const id="dl_92b164ede40047e563f3";
export const url=new URL("../icons/development/ai-robots/automation/automation.svg?v=3f4530e725810ad51e8d261c7b97d5d98bcab2d9fc3cd46d7db8a3f685ac8d9a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
