export const name="cloud-sun";
export const id="dl_0f21d7c621704c75b3b9";
export const url=new URL("../icons/nature/weather/cloud-sun/cloud-sun.svg?v=776f18019f046bc7b6c7b9df32a83bd61ea5b8dbd9c97952de1aed145d9a6670",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
