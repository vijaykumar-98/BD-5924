// Create a buffer of 10 bytes filled with zeros
const buffer1 = Buffer.alloc(10);
console.log(buffer1);

// Create a buffer from a string
const buffer2 = Buffer.from('Hello, World!')
console.log(buffer2);
console.log(buffer2.toString());

const buffer = Buffer.alloc(10);
// Write a string to the buffer
buffer.write('Hello');
console.log(buffer);
console.log(buffer.toString());


