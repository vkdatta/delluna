export const name="zodiac-indian-dhanu-bold";
export const id="dl_737a3a6532d94805add2";
export const url=new URL("../icons/icons/zodiac-indian-dhanu/zodiac-indian-dhanu-bold.svg?v=a5180ad70bd7d4ce933e87e8e2ecb0d8a69c01d3d26c4d1391de62a8e4dfa4d5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
