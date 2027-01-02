export const name="moped-package";
export const id="dl_b6680b842e442e866c5d";
export const url=new URL("../icons/transport/cars-road/moped-package/moped-package.svg?v=3dbc1a1c80d83421fcff200bbbf866ca763cc92aedb0f2ded899c07a8f6765ff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
