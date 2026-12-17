export const name="19mp";
export const id="dl_bff72564eda255015c0d";
export const url=new URL("../icons/media/photo-megapixels/19mp/19mp.svg?v=05a2c46c8a3436742eef2448b17738cf3b6730d98e2457119b2a6fde3bbf8a8e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
