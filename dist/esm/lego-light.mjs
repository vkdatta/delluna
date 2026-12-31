export const name="lego-light";
export const id="dl_437626a50e6b4d9db2d7";
export const url=new URL("../icons/leisure/games-toys/lego/lego-light.svg?v=01900c4930dd707beae82ff098b90b4e28a427b2620978b3d7a0a916abfb3b5a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
