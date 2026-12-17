export const name="arrow-circle-down-right-thin";
export const id="dl_d6166a3e88e94d84aee2";
export const url=new URL("../icons/arrows/in-circle-square/arrow-circle-down-right/arrow-circle-down-right-thin.svg?v=ce3dcd249480f8ef9d695ba158274ae35b379b0742484de0b88d61330ab0f211",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
