export const name="flash-on";
export const id="dl_90864050f034cad23c66";
export const url=new URL("../icons/media/photography-camera/flash-on/flash-on.svg?v=9eca13ec43cc83c992106188a147f2ff0aa4625065c9ed3667b5bd4f08623b40",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
