export const name="chef-hat";
export const id="dl_2578dd8c81cb42849934";
export const url=new URL("../icons/leisure/fashion/chef-hat/chef-hat.svg?v=ae6cdda60bb70cc9589b337b1839cbe78e6c7ad198d4328e18bd4b01f7cc1526",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
