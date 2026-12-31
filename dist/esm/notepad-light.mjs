export const name="notepad-light";
export const id="dl_29969a5b2ce7441cbb44";
export const url=new URL("../icons/files-storage/documents-notes/notepad/notepad-light.svg?v=bd4cec9543e1d1098fe1a6ad5fa48eb63a41ffe243b5e1c3765c9ba8e8b5a13c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
