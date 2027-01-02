export const name="light-mode-auto-fill";
export const id="dl_2eac928abb32768dd306";
export const url=new URL("../icons/ui/display-theme/light-mode-auto/light-mode-auto-fill.svg?v=38c49f07f93bc68ffc453768e9a7b31ef542e7757143f02a0c01f49e0272df9a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
