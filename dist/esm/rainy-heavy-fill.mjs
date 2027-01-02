export const name="rainy-heavy-fill";
export const id="dl_1619919f1c6a507a0748";
export const url=new URL("../icons/nature/weather/rainy-heavy/rainy-heavy-fill.svg?v=a337509a6924e7f5f853c13fa61ab96eb64ac77a8583cbd0c9166c5adc38623a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
