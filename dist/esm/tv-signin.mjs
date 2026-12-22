export const name="tv-signin";
export const id="dl_9b5004325c64fa3d3f92";
export const url=new URL("../icons/media/video-cinema/tv-signin/tv-signin.svg?v=9c76a9a331f253835fafd53f1e8fbdb05bd60ac9f074ad631da41d1c2f717a79",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
