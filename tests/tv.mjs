import {toVisual} from './src/arshape.js';
console.log([...toVisual('فاتح Rezzig رقم 123')].map(c=>c.codePointAt(0).toString(16)).join(' '));
