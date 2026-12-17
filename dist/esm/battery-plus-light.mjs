export const name="battery-plus-light";
export const id="dl_552c786ca7eb4b60884b";
export const url=new URL("../icons/mobile/battery/battery-plus/battery-plus-light.svg?v=e55709a14e2114a98fa7a227306835c32dc6dab549d1ea4ba77bdc4cf58afc39",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
