export const name="mobile-2";
export const id="dl_8aec1149cf36820f2d3a";
export const url=new URL("../icons/mobile/phone/mobile-2/mobile-2.svg?v=348599d001f842dd707f459da91e36c4b4a20fe4e6c97e582c5ada4ba07a0c69",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
