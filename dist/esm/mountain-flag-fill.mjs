export const name="mountain-flag-fill";
export const id="dl_e193e399ce9880e01ecf";
export const url=new URL("../icons/nature/space-landscape-fire/mountain-flag/mountain-flag-fill.svg?v=fbc5f8aa64cd556e94ea65c9c2db0609eb62944a49e049dfa1368a32205e36df",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
