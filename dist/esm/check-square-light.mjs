export const name="check-square-light";
export const id="dl_e2299cad2fae4befa13d";
export const url=new URL("../icons/ui/selection-controls/check-square/check-square-light.svg?v=44169d2e5f5c268cea2d17ed7d4a2c8a5565f779ce01c210e04f83d93d9cbf3e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
