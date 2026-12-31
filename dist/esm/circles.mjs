export const name="circles";
export const id="dl_1474dd408ea123b63403";
export const url=new URL("../icons/shapes/basic-shapes/circles/circles.svg?v=0aa12e1fcb66564ab5a9d48bf9d98cd434b55a6daf7c7182ac34661c574814a8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
