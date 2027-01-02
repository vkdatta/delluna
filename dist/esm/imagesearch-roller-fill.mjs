export const name="imagesearch-roller-fill";
export const id="dl_b4e459fcd07069a29e0e";
export const url=new URL("../icons/media/photography-camera/imagesearch-roller/imagesearch-roller-fill.svg?v=47b21b0c4ba40dabdb0d9eafc7379124637399235e3492638ae44d0e8625e799",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
