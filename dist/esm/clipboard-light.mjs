export const name="clipboard-light";
export const id="dl_be75e0eedc634e5da4b0";
export const url=new URL("../icons/files-storage/documents-notes/clipboard/clipboard-light.svg?v=c62d801ce7c438a764016521a98ab0927b24e34a70ffe7acf20bc352977105b9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
