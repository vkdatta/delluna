export const name="theater-comedy-fill";
export const id="dl_864e67582a2602a70ef2";
export const url=new URL("../icons/leisure/entertainment-celebration/theater-comedy/theater-comedy-fill.svg?v=37016dbfc8f9656c859401485fb608f47411e8fd7d26ee62dbdb55ee05291630",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
