export const name="google-tv-remote-fill";
export const id="dl_c704dfb7524f023bca79";
export const url=new URL("../icons/brands/logos/google-tv-remote/google-tv-remote-fill.svg?v=1f28344ff8896d1088a182ee79f9b94148ee4237e33415850c9fdc81519b73c4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
