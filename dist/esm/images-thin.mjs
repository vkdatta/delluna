export const name="images-thin";
export const id="dl_d976dd8fb9474e69a605";
export const url=new URL("../icons/media/images-gallery/images/images-thin.svg?v=2c923f5b194ddbafd1db1beb8a73ed1746295f286952b34e80715d1873c96cb9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
