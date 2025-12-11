// // First Activity
// // var fs = require('fs');

// // fs.writeFile('mytextfiel.txt', 'I change the content', function (err){
// //     if (err) throw err;
// //     console.log('Content changed!')
// // });


//Second Activity
// var fs = require('fs');


// fs.unlink('newfile.txt', function (err) {
//     if(err) throw err;
//     console.log('File Deleted!')
// });


// Third Activity
var fs = require('fs');

fs.rename('file.txt', 'myrenamedfile.txt', function (err){
    if (err) throw err;
    console.log('File Renamed')
})