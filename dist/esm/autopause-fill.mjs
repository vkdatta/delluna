export const name="autopause-fill";
export const id="dl_6c0a03909dfbab460a2a";
export const url=new URL("../icons/media/playback-controls/autopause/autopause-fill.svg?v=bf8a6250a29a5d3ccf270bcd39377e244de8663bb1cde4a4dede59b7c2116fbf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
