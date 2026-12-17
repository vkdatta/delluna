export const name="flag-banner-fold-light";
export const id="dl_ba5bbb86874b4330a4f9";
export const url=new URL("../icons/symbols/flags-signs/flag-banner-fold/flag-banner-fold-light.svg?v=6f1c2e1bdc08aa204e6385982c6b665211162a8126b3b310a20d4479899ce4a0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
