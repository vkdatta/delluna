export const name="goggles-light";
export const id="dl_d26dc721b329452bbc5a";
export const url=new URL("../icons/devices/tablets-wearables/goggles/goggles-light.svg?v=0375759fb70c1cfe63881a1734c8ec6bd99dae51037a984897a762f4b9393af9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
