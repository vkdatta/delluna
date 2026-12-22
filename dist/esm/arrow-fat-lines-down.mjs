export const name="arrow-fat-lines-down";
export const id="dl_aa687f43b3fc42838e77";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-lines-down/arrow-fat-lines-down.svg?v=8992425b5b0b38bef503e72875ce3201a64aa372af236927617976b1c3a80f24",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
