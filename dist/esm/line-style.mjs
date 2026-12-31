export const name="line-style";
export const id="dl_e736ff4752dc47139cf5";
export const url=new URL("../icons/shapes/lines-dots-patterns/line-style/line-style.svg?v=43b9107c479e66a097daad7579e1947cbdbaba2d6ddfe48dbd2c159223f7d3cb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
