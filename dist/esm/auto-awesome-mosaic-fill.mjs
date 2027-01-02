export const name="auto-awesome-mosaic-fill";
export const id="dl_784dcb051dab0fbca1cf";
export const url=new URL("../icons/symbols/ratings-favorites/auto-awesome-mosaic/auto-awesome-mosaic-fill.svg?v=4cf28f187c0fce86898b9829fd07be82a47a888c0dceeb58902aa041bcf3e59d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
