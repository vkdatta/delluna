export const name="earbuds-2";
export const id="dl_6a266a357ab554e93434";
export const url=new URL("../icons/media/audio-devices-volume/earbuds-2/earbuds-2.svg?v=135a8d3428f741dce3e1cd5159db2cafb1bd47f9d65ccfe51f1b58e735d6c552",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
