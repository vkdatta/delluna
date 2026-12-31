export const name="sports-rugby-fill";
export const id="dl_795ac1ed6d86755f274d";
export const url=new URL("../icons/leisure/sports/sports-rugby/sports-rugby-fill.svg?v=03c9705423d58f0d26d9caac01fabaf7188c800e30611bfcc17d41edb382ac10",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
