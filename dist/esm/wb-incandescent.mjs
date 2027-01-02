export const name="wb-incandescent";
export const id="dl_71148bc790c49a68e112";
export const url=new URL("../icons/media/image-editing/wb-incandescent/wb-incandescent.svg?v=d9e26509d29bc1398d10f60f273f4e6cb5d513687b6e32230225d269b163b0c9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
