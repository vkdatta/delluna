export const name="folder-thin";
export const id="dl_b588840c96914f31abab";
export const url=new URL("../icons/files-storage/folders/folder/folder-thin.svg?v=04fb2317774e3ab6f053d8c6a5b7b2af56304afe9b1e9b51073aa4c6233ad147",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
