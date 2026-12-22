export const name="codesandbox-logo-duotone";
export const id="dl_c7ad1bdc9d8c4dc69c6a";
export const url=new URL("../icons/brands/logos/codesandbox-logo/codesandbox-logo-duotone.svg?v=08effb1ab44c70c2e03e7776475332881bd29af04f11fa2b87dc424e9929d9bf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
