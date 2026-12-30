export const name="chevrons-down-light";
export const id="dl_f6dc235ab8e346f78379";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-down/chevrons-down-light.svg?v=d8171fedbbfd22480fe2cac8b754d4c3c38ee5f340d088313ee5866770a766e7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
