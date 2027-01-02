export const name="linux-logo-light";
export const id="dl_2febc6e721794d5a8c8d";
export const url=new URL("../icons/brands/logos/linux-logo/linux-logo-light.svg?v=923eed97da6e47d4c38ceebd0cf8e5d234863527fd7d01ff20e8e2a12ec1418f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
