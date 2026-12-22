export const name="4k";
export const id="dl_560dfed3a1d2836ad1af";
export const url=new URL("../icons/media/video-resolution/4k/4k.svg?v=e530950bf86cf292b57c19ab2c284c24576251ce743be20a36c0f021f6ad9dad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
