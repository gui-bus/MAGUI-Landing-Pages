const path = require('node:path');
const sharp = require(require.resolve('sharp', { paths: [require.resolve('next/package.json')] }));
const directory = path.resolve(__dirname, '../public/images/helena-duarte');
async function main() {
  // Keep identical alpha silhouettes for both production colorways.
  const source = await sharp(path.join(directory, 'identity-green-source.webp')).trim().png().toBuffer();
  const {width,height} = await sharp(source).metadata();
  await sharp(source).webp({lossless:true}).toFile(path.join(directory,'identity-green.webp'));
  const reversed = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><defs><filter id="white" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/></filter></defs><image width="${width}" height="${height}" href="data:image/png;base64,${source.toString('base64')}" filter="url(#white)"/></svg>`);
  const white = await sharp(reversed).png().toBuffer();
  await sharp(white).webp({lossless:true}).toFile(path.join(directory,'identity-white.webp'));

  await sharp(white).resize({width:1100,height:900,fit:'inside'}).webp({lossless:true}).toFile(path.join(directory,'project-cover-mark.webp'));
  const mark = await sharp(white).resize(1020).png().toBuffer();
  const markInfo = await sharp(mark).metadata();
  const shade = Buffer.from('<svg width="1400" height="1120"><rect width="1400" height="1120" fill="#102d26" fill-opacity=".4"/></svg>');
  await sharp(path.join(directory,'helena.webp')).resize(1400,1120,{fit:'cover',position:'north'}).composite([{input:shade},{input:mark,left:190,top:Math.round((1120-markInfo.height)/2)}]).webp({quality:91}).toFile(path.join(directory,'project-cover.webp'));
  console.log(`Helena identity: ${width} x ${height}; assets and covers ready.`);
}
main().catch(error=>{console.error(error);process.exitCode=1;});
