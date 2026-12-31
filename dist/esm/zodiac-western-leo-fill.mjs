export const name="zodiac-western-leo-fill";
export const id="dl_ea9b17616e454e87bcb8";
export const url=new URL("../icons/icons/zodiac-western-leo/zodiac-western-leo-fill.svg?v=6f5e3427412e1a3a1c94f139bcfcc0d3f6358a827791692744c4d1d28695e51e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
