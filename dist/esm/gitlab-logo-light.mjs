export const name="gitlab-logo-light";
export const id="dl_d4f772ca4d474d47980e";
export const url=new URL("../icons/brands/logos/gitlab-logo/gitlab-logo-light.svg?v=35bbcf01f36528c4cecb6d16283ea06a2e90887365d573df4c6f8ceb3e190d69",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
