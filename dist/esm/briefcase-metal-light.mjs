export const name="briefcase-metal-light";
export const id="dl_ae3076e92553443bbb33";
export const url=new URL("../icons/education-work/business-office/briefcase-metal/briefcase-metal-light.svg?v=06ebc7b502656fbdcf3f5e54b1bc64a7d9217c232eb8a07119a756c1f0dd3bf7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
