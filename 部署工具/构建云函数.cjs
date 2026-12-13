// A single file for the Back4App web editor. No credentials or build dependencies.
const fs = require('node:fs'), path = require('node:path')
const cloud = path.join(__dirname,'本地预览','cloud')
const read=name=>fs.readFileSync(path.join(cloud,name),'utf8')
const verify=read('verify.js').split('module.exports =')[0].trim()
const entry=read('main.js').replace("const {check,validateChange} = require('./verify')",verify.replace("'use strict'\n",''))
const dir=path.join(__dirname,'发布','cloud')
fs.mkdirSync(dir,{recursive:true})
fs.writeFileSync(path.join(dir,'main.js'),entry)
