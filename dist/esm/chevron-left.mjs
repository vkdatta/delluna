export const name="chevron-left";
export const id="dl_5ffdff5a1ea56855ec87";
export const url=new URL("../icons/arrows/chevrons-carets/chevron_left/chevron-left/chevron-left.svg?v=5bbcce1affb582a8ca14e3f0e8c2928c654fd833a3d5ef02ca9124c7d0df7439",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
