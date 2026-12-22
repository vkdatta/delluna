export const name="imagesearch-roller-fill";
export const id="dl_b4e459fcd07069a29e0e";
export const url=new URL("../icons/media/photography-camera/imagesearch-roller/imagesearch-roller-fill.svg?v=bad3ccae200921d7f01a16dad8919c49385527d2a7f898d697218eb7f111cc2c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
