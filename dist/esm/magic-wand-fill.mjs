export const name="magic-wand-fill";
export const id="dl_51be8b5696ed4cc98010";
export const url=new URL("../icons/leisure/entertainment-celebration/magic-wand/magic-wand-fill.svg?v=ead6a6b83fbae0f8c3bec56a5200c5a3b5cc7f568d19e1b7d44c0c792388ef85",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
