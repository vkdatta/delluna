export const name="simulation-fill";
export const id="dl_5d2d67c1a93c80c1863e";
export const url=new URL("../icons/misc/other/simulation/simulation-fill.svg?v=cd11731af194865ba0a19c00d16acbbfb8fb59a76d2ab947af2d450f5edfddcb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
