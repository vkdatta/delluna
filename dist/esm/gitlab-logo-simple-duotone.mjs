export const name="gitlab-logo-simple-duotone";
export const id="dl_cd54c8d232054d22b3a7";
export const url=new URL("../icons/brands/logos/gitlab-logo-simple/gitlab-logo-simple-duotone.svg?v=34076db178c3bd53efe9e968312b9be62f10c1161ad96d73dccd49f6448926a9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
