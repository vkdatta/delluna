export const name="arrow-fat-line-down-bold";
export const id="dl_88ea0f6a951048d0a5cd";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-line-down/arrow-fat-line-down-bold.svg?v=1a3fbee56faee8e53151ef96d18c3513e20324243adceb3e3e26b66d37fd1b66",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
