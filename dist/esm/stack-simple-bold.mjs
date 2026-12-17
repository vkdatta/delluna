export const name="stack-simple-bold";
export const id="dl_b0f05795a376150d775c";
export const url=new URL("../icons/ui/layout-panels/stack-simple/stack-simple-bold.svg?v=2da9173cfca0ca60a793f62e2fb427b11634c9b452085f0d74022bdbbe958104",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
