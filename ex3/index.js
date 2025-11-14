const date = require('./node_modules/moment');
const currentDate = moment().format('dddd, MMMM Do YYYY');
const pastDate = moment('1976-11-26');
const yearsAgo = moment().diff(pastDate, 'years');
console.log(currentDate);
console.log(`${yearsAgo} years ago`);