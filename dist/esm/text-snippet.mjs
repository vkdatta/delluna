export const name="text-snippet";
export const id="dl_3c02504e20d54d55a4ec";
export const url=new URL("../icons/text-editing/headings-fonts/text-snippet/text-snippet.svg?v=e1ba5dcbc2fee21434a6f32ff783cd2c651889feab36a52412c5539475725127",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
