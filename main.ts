p='/input/',f=require('fs')
f.writeFileSync('/output/'+f.readdirSync(p)[0].slice(0,-2)+'out',(f.readFileSync(p+f.readdirSync(p)[0])+'').replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))
