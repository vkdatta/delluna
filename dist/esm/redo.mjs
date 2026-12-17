export const name="redo";
export const id="dl_36c32977254b00511686";
export const url=new URL("../icons/arrows/turns-curves/redo/redo.svg?v=4d69626fc90aff899eb75406e476d94a1d1894e302609bd927c483db5c90a19a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
