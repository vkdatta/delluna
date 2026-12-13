export const name="ligature";
export const id="dl_8f74f75de6a1490aaff6";
export const url=new URL("../icons/text-editing/headings-fonts/ligature/ligature.svg?v=611c755f256f7d7fde6a57c35545e7c7d917d0b7a1eb03fb36a4ea36f1a80700",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
