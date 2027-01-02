export const name="mode-fan-fill";
export const id="dl_51be41f036e8546a604e";
export const url=new URL("../icons/smart-home/climate-hvac/mode-fan/mode-fan-fill.svg?v=7046b76759c2d3dead9578e8e41f2449c49c0167d6bbc16ff5696a1cc60e69b0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
