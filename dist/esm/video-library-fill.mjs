export const name="video-library-fill";
export const id="dl_b432d70427c040c2a9f4";
export const url=new URL("../icons/media/video-cinema/video-library/video-library-fill.svg?v=6e689696e0827493f51ec449bc242e896ac025aae4f896613df42193133bc643",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
