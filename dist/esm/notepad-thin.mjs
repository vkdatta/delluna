export const name="notepad-thin";
export const id="dl_d316b53a3cee42b9a552";
export const url=new URL("../icons/files-storage/documents-notes/notepad/notepad-thin.svg?v=eac214a46c1884319dc53e4c5b9e934222c8fb390f7724c36f869b3dc52865fb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
