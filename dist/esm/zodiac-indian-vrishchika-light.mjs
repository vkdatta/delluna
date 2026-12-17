export const name="zodiac-indian-vrishchika-light";
export const id="dl_0e308a140f3d4bd3bb31";
export const url=new URL("../icons/icons/zodiac-indian-vrishchika/zodiac-indian-vrishchika-light.svg?v=64944c5609a6f7505e4f5d7e778746e85e4357bfcccc62a2c58167de15b78e6e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
