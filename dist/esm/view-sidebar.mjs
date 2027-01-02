export const name="view-sidebar";
export const id="dl_5c901060cae2c8e21deb";
export const url=new URL("../icons/ui/layout-panels/view-sidebar/view-sidebar.svg?v=fc501bb1210a89abc0c79b6ef5547d40a9b4eded67fbcd4e0aef1cc16ff2f0c9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
