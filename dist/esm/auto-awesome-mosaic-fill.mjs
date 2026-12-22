export const name="auto-awesome-mosaic-fill";
export const id="dl_784dcb051dab0fbca1cf";
export const url=new URL("../icons/symbols/ratings-favorites/auto-awesome-mosaic/auto-awesome-mosaic-fill.svg?v=5487434f2997eb1415ad673647756b361107ea8f982f1c8e2a2eee7386c895f8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
