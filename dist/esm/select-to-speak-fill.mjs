export const name="select-to-speak-fill";
export const id="dl_7c78b927e82712ac7e89";
export const url=new URL("../icons/ui/selection-controls/select-to-speak/select-to-speak-fill.svg?v=8fd110bcc3a7a18b564fdf039605ce8a21468a34f9eb064f49f946446f8e2e6b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
