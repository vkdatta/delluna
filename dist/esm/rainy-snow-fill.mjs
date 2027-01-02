export const name="rainy-snow-fill";
export const id="dl_5c9411d52b116b447a3a";
export const url=new URL("../icons/nature/weather/rainy-snow/rainy-snow-fill.svg?v=f4140ba6cbc457abfd58055fc44fead7bb77a2e872dca5984980d8aa39463fc5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
