export const name="arrow-fat-line-right-bold";
export const id="dl_fd27aa8fd2034dd9a28a";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-line-right/arrow-fat-line-right-bold.svg?v=59a414f1f7851c1ce3323859b1f417eddad870e32ad3f437f23a9f29e61c3d94",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
