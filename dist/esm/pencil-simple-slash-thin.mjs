export const name="pencil-simple-slash-thin";
export const id="dl_dae753adaf5042f1a7f8";
export const url=new URL("../icons/drawing-design/drawing-tools/pencil-simple-slash/pencil-simple-slash-thin.svg?v=90f8676c05776f1778cb5d22369d1533d9dd8f02e5dbf3897d22e9a4901d319e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
