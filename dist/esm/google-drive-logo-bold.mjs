export const name="google-drive-logo-bold";
export const id="dl_e9325c72b5f044ccad71";
export const url=new URL("../icons/brands/logos/google-drive-logo/google-drive-logo-bold.svg?v=d6909b5fc0f8a8beb1c3fd524f834eb06cd6da9376b35d423faeb5289bfc672f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
