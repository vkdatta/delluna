export const name="swap-horiz";
export const id="dl_cfbdd66665ac7c5c8ef0";
export const url=new URL("../icons/arrows/swap-sync/swap-horiz/swap-horiz.svg?v=0da33b510bf21994ba192e493f934005041799bffb7912f08e94ccd8ba419c16",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
