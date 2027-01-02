export const name="special-character-fill";
export const id="dl_03751c4862df2dcb8ca3";
export const url=new URL("../icons/text-editing/headings-fonts/special-character/special-character-fill.svg?v=a60862cd13fbc7b2a861f71f34517481d7292996ca62b3d9f2a9e1e9d772f2c8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
