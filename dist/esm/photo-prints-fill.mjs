export const name="photo-prints-fill";
export const id="dl_bf52b0c78a28f6abdc60";
export const url=new URL("../icons/media/images-gallery/photo-prints/photo-prints-fill.svg?v=b36fc94bbf953be5ba0e9970e086652e7b5713820ea7ff849b6c6a55396141d1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
