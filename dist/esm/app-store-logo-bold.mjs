export const name="app-store-logo-bold";
export const id="dl_412ba5689fa348d1992b";
export const url=new URL("../icons/brands/logos/app-store-logo/app-store-logo-bold.svg?v=e442c1543883db484f1fd7112b0cbe9c433fb7fce2a494f93b95796e2d41ef28",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
