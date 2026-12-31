export const name="files";
export const id="dl_0c796e09992241f1b579";
export const url=new URL("../icons/files-storage/files/files/files.svg?v=0f109cfe235de91cd29cb6513d94f34b920d3ca8449f2dc58bcebc1cded5b1e4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
