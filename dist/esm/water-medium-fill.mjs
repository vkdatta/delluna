export const name="water-medium-fill";
export const id="dl_6ce33d3ba9186caedab4";
export const url=new URL("../icons/nature/weather/water-medium/water-medium-fill.svg?v=feca5d649ded79a5bd0ec9aa6f40dd80d1528a4ef762ed4cee8021edcee8d7bc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
