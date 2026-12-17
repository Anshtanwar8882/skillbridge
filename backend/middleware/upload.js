const multer = require('multer');
const fs = require('node:fs');
const path = require('node:path');
const {randomUUID} = require('node:crypto');
const root = path.resolve(process.env.UPLOAD_DIR || './uploads');
fs.mkdirSync(root,{recursive:true,mode:0o700});

const formats = new Map([
  ['application/pdf', ['pdf','255044462d']],
  ['image/png', ['png','89504e470d0a1a0a']],
  ['image/jpeg', ['jpg','ffd8ff']]
]);
const upload = multer({storage:multer.memoryStorage(),
  limits:{fileSize:5*1024*1024,files:1,fields:0}});

function save(file) {
  const format = formats.get(file.mimetype);
  if (!format || !/\.(pdf|png|jpe?g)$/i.test(file.originalname) ||
      path.extname(file.originalname).slice(1).toLowerCase().replace('jpeg','jpg') !== format[0] ||
      !file.buffer.subarray(0,format[1].length/2).equals(Buffer.from(format[1],'hex')))
    return null;
  const filename = randomUUID()+'.'+format[0];
  fs.writeFileSync(path.join(root,filename),file.buffer,{flag:'wx',mode:0o600});
  return filename;
}

function discard(filename) {
  if (filename && /^[a-f0-9-]{36}\.(pdf|png|jpg)$/.test(filename))
    fs.unlink(path.join(root,filename),err => {
      if (err && err.code !== 'ENOENT') console.error('Document cleanup failed.');
    });
}
module.exports = {upload, save, discard, root};
