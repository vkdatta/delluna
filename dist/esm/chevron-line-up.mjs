export const name="chevron-line-up";
export const id="dl_fe9a9ddee6c14ab19fc6";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-line-up/chevron-line-up.svg?v=70e93fd2481d2118928f5d7dcb4ff6403409ad8f418dcd0898d72434b5b90dce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
