export const name="format-image-front";
export const id="dl_59ddc5e957402e71c546";
export const url=new URL("../icons/text-editing/formatting/format-image-front/format-image-front.svg?v=3150338565966a8c2a82e2c35e900c68140961e378ea420a4de573054b3f5572",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
