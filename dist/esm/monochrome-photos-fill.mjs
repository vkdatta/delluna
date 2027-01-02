export const name="monochrome-photos-fill";
export const id="dl_df471ff2a3e5ad84963d";
export const url=new URL("../icons/media/images-gallery/monochrome-photos/monochrome-photos-fill.svg?v=a33e49f59aaf87a7349834c518c76f3840b40bd9b4b05dd85495e127b890f828",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
