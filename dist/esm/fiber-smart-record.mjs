export const name="fiber-smart-record";
export const id="dl_182535133141fad223aa";
export const url=new URL("../icons/media/playback-controls/fiber-smart-record/fiber-smart-record.svg?v=ef421d8fcefcdb990687e660171da5179ea4451ec1da6d6f03e7b6c25c581fe9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
