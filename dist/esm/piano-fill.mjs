export const name="piano-fill";
export const id="dl_fc5b84157e4721397cd4";
export const url=new URL("../icons/media/music-audio/piano/piano-fill.svg?v=133f31cd731aa0d5639e6af34f6b66e50b2cb55ba8c9310fdf0383f034e6da9a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
