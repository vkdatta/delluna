export const name="venetian-mask";
export const id="dl_288ae75dbd534ef0a47b";
export const url=new URL("../icons/health-medical/medical-care/venetian-mask/venetian-mask.svg?v=c2e14e48ce14ff0fb4221ebdff8696fe7b5120d72297811d6ba4102db41d127d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
