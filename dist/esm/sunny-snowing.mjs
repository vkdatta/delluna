export const name="sunny-snowing";
export const id="dl_6da7f3b23fdc2dfd4b4e";
export const url=new URL("../icons/nature/weather/sunny-snowing/sunny-snowing.svg?v=c48829202523a15471236d068f4d79714969b130221c10025cdc91bc00ab9dcc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
