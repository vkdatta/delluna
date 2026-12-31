export const name="angular-logo-bold";
export const id="dl_2b87b4d0130b468bb416";
export const url=new URL("../icons/brands/logos/angular-logo/angular-logo-bold.svg?v=1def030310230ac1905d918e589895e094fb208105b9f209275d2528d152f03e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
