const path = require('path');

const fullPath = path.join('/users', 'docs', 'file.txt');
console.log(fullPath);

const configPath = path.join(__dirname, 'config', 'app-config.json');
console.log(configPath);

console.log(path.resolve('folder', 'file.txt'));

console.log(path.resolve('/first/path', '/second/path', 'file.txt')); 


const path1  = require('path');

const filePath = '/users/shared/docs/my-file.txt';

// Get the full filename
console.log(path1.basename(filePath)); 

// Get the filename without a specific extension
console.log(path1.basename(filePath, '.txt')); 

const parsedPath = path.parse(filePath);
console.log(parsedPath);

const formattedPath = path.format({
  dir: '/home/user/newDir',
  base: 'newFile.js'
});
console.log(formattedPath);

