export const name="serif-fill";
export const id="dl_22e0af3be610a9f9d4f3";
export const url=new URL("../icons/text-editing/headings-fonts/serif/serif-fill.svg?v=996a7a804e0f0ed98d6bfea06527f61cfe3a375adc6418f32ab5cb59a1335dbb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
