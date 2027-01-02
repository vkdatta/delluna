export const name="air-freshener";
export const id="dl_610073c3b05c7e2e0941";
export const url=new URL("../icons/smart-home/climate-hvac/air-freshener/air-freshener.svg?v=0b61838163153d8a12831277ca7eac084df74e2433ca7ca3e44bc640f17123de",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
