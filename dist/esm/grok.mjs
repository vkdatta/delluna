export const name="grok";
export const id="dl_4dcfb544de60337270a2";
export const url=new URL("../icons/brands/logos/grok/grok.svg?v=6457f0782ce50676ce98000da64fa2e6d4352ba9d2c18dd37feea8b48be86ccf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
