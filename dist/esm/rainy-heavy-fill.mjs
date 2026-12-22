export const name="rainy-heavy-fill";
export const id="dl_1619919f1c6a507a0748";
export const url=new URL("../icons/nature/weather/rainy-heavy/rainy-heavy-fill.svg?v=734ef7acf95456304416103c6bebfa5f0a2afbeca710812c76b79c292a2ba1ee",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
