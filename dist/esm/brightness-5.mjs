export const name="brightness-5";
export const id="dl_ed1efff9caedf7cb858b";
export const url=new URL("../icons/ui/display-theme/brightness-5/brightness-5.svg?v=6dbe9ad92b54600fa29865e151aad6f1637a487254f99df5dcfd07e95146f57e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
